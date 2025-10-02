import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRegistrationSchema } from "@shared/schema";
import { sendConfirmationEmail, sendAdminNotification } from "./email";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Registration endpoint
  app.post("/api/registrations", async (req, res) => {
    try {
      const validatedData = insertRegistrationSchema.parse(req.body);
      
      // Check if email already exists
      const existingRegistration = await storage.getRegistrationByEmail(validatedData.email);
      if (existingRegistration) {
        return res.status(400).json({ 
          message: "Un utente con questa email è già registrato al workshop." 
        });
      }

      const registration = await storage.createRegistration(validatedData);
      
      // Invio email di conferma all'utente e notifica admin
      console.log('🚀 Tentativo invio email per:', registration.email);
      try {
        const [confirmationResult, adminResult] = await Promise.all([
          sendConfirmationEmail({
            ...registration,
            interests: registration.interests || undefined
          }),
          sendAdminNotification({
            ...registration,
            interests: registration.interests || undefined
          })
        ]);
        console.log('✅ Risultati invio email:', { confirmationResult, adminResult });
      } catch (emailError) {
        console.error('❌ Errore invio email completo:', emailError);
        // Non blocchiamo la registrazione se le email falliscono
      }
      
      res.status(201).json({ 
        message: "Registrazione completata con successo! Ti abbiamo inviato un'email di conferma.",
        registration: {
          id: registration.id,
          firstName: registration.firstName,
          lastName: registration.lastName,
          email: registration.email
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Dati di registrazione non validi",
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Errore interno del server" });
    }
  });

  // Get all registrations (admin endpoint)
  app.get("/api/registrations", async (req, res) => {
    try {
      const registrations = await storage.getAllRegistrations();
      res.json(registrations);
    } catch (error) {
      res.status(500).json({ message: "Errore interno del server" });
    }
  });

  // Test email endpoint (per debug)
  app.post("/api/test-email", async (req, res) => {
    try {
      const testEmail = await sendConfirmationEmail({
        firstName: "Test",
        lastName: "User",
        email: req.body.email || "delivered@resend.dev",
        phone: "+39 123 456 7890",
        company: "Test Company",
        role: "Test Role",
        industry: "Test Industry",
        interests: ["Test Interest"]
      });
      
      res.json({ success: testEmail, message: "Test email inviata" });
    } catch (error) {
      res.status(500).json({ error: "Errore invio test email", details: error });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
