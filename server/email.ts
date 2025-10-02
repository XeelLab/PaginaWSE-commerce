import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  industry: string;
  interests?: string[];
}

export async function sendConfirmationEmail(registration: RegistrationData): Promise<boolean> {
  console.log('📧 Tentativo invio email conferma a:', registration.email);
  try {
    const result = await resend.emails.send({
      from: 'info@xeel-ai-workshop.online',
      to: registration.email,
      subject: '✅ Registrazione confermata - Workshop IA per la Produzione',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Registrazione Workshop AI</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #EF7728 0%, #d86823 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🎉 Registrazione Confermata!</h1>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
            <p>Ciao <strong>${registration.firstName}</strong>,</p>
            
            <p>La tua registrazione al workshop <strong>"COLLEGA L'IA ai tuoi dati di produzione"</strong> è stata confermata con successo!</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #EF7728;">
              <h3 style="color: #EF7728; margin-top: 0;">📅 Dettagli del Workshop</h3>
              <p><strong>Data:</strong> 24 Settembre 2025</p>
              <p><strong>Orario:</strong> 15:30 - 16:30 (60 minuti)</p>
              <p><strong>Modalità:</strong> Online</p>
              <p><strong>Link di accesso:</strong> Ti verrà inviato il giorno del workshop</p>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">👤 I tuoi dati di registrazione</h3>
              <p><strong>Nome:</strong> ${registration.firstName} ${registration.lastName}</p>
              <p><strong>Azienda:</strong> ${registration.company}</p>
              <p><strong>Ruolo:</strong> ${registration.role}</p>
              <p><strong>Settore:</strong> ${registration.industry}</p>
              ${registration.interests && registration.interests.length > 0 ? 
                `<p><strong>Interessi:</strong> ${registration.interests.join(', ')}</p>` : ''}
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e2e8f0;">
              <h3 style="color: #EF7728; margin-top: 0; margin-bottom: 16px; font-size: 18px;">🏭 Programma del Workshop</h3>
              <div style="margin-bottom: 12px;">
                <div style="background: #06b6d4; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; vertical-align: middle;">1</div>
                <strong style="color: #334155;">IA Connector 2025: la presa USB della fabbrica</strong>
                <div style="margin-left: 40px; color: #64748b; font-size: 14px; margin-top: 4px;">Un protocollo universale che fa parlare ChatGPT/Claude con ERP, MES, SCADA</div>
              </div>
              <div style="margin-bottom: 12px;">
                <div style="background: #06b6d4; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; vertical-align: middle;">2</div>
                <strong style="color: #334155;">Plant Agents che trasformano MRP, APS e qualità</strong>
                <div style="margin-left: 40px; color: #64748b; font-size: 14px; margin-top: 4px;">Come gli agenti LLM trasformano pianificazione e controllo qualità</div>
              </div>
              <div style="margin-bottom: 12px;">
                <div style="background: #06b6d4; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; vertical-align: middle;">3</div>
                <strong style="color: #334155;">Demo live: preventivazione, pianificazione, "Chat with the Plant"</strong>
                <div style="margin-left: 40px; color: #64748b; font-size: 14px; margin-top: 4px;">Casi d'uso concreti con demo live e KPI misurabili</div>
              </div>
              <div style="margin-bottom: 12px;">
                <div style="background: #06b6d4; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; vertical-align: middle;">4</div>
                <strong style="color: #334155;">Blueprint progetto dall'Ordine al Lotto</strong>
                <div style="margin-left: 40px; color: #64748b; font-size: 14px; margin-top: 4px;">4 fasi per attivare il Connector e governare il change-management</div>
              </div>
              <div style="margin-bottom: 12px;">
                <div style="background: #dc2626; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; vertical-align: middle;">5</div>
                <strong style="color: #334155;">Privacy & Sicurezza OT</strong>
                <div style="margin-left: 40px; color: #64748b; font-size: 14px; margin-top: 4px;">Segmentazione rete, RBAC "least privilege", data-minimization, runtime on-prem/cloud ibrido</div>
              </div>
              <div style="margin-bottom: 12px;">
                <div style="background: #06b6d4; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; vertical-align: middle;">6</div>
                <strong style="color: #334155;">Panorama Use-Case (7)</strong>
                <div style="margin-left: 40px; color: #64748b; font-size: 14px; margin-top: 4px;">Casi d'uso concreti per la produzione manifatturiera</div>
              </div>
              <div style="margin-bottom: 12px;">
                <div style="background: #059669; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; vertical-align: middle;">7</div>
                <strong style="color: #334155;">Live Demo ×3</strong>
                <div style="margin-left: 40px; color: #64748b; font-size: 14px; margin-top: 4px;">• Preventivo su ordine custom • Piano produzione adattivo • "Chat with the Plant": KPI OEE</div>
              </div>
              <div style="margin-bottom: 0;">
                <div style="background: #1e40af; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; vertical-align: middle;">8</div>
                <strong style="color: #334155;">Q&A & Next steps</strong>
                <div style="margin-left: 40px; color: #64748b; font-size: 14px; margin-top: 4px;">Domande e scelta PoC</div>
              </div>
            </div>
            
            <p>Ti invieremo un promemoria con il link di accesso il giorno prima del workshop.</p>
            
            <p>Per qualsiasi domanda, rispondi a questa email.</p>
            
            <p style="margin-top: 30px;">
              A presto!<br>
              <strong>Team Workshop AI</strong>
            </p>
          </div>
          
          <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
            <p>Hai ricevuto questa email perché ti sei registrato al nostro workshop AI.</p>
          </div>
        </body>
        </html>
      `,
    });

    if (result.error) {
      console.error('❌ Errore Resend email conferma:', result.error);
      return false;
    }
    console.log('✅ Email conferma inviata con successo:', result);
    return true;
  } catch (error) {
    console.error('❌ Errore invio email conferma:', error);
    return false;
  }
}

export async function sendAdminNotification(registration: RegistrationData): Promise<boolean> {
  console.log('📧 Tentativo invio notifica admin per:', registration.email);
  try {
    const result = await resend.emails.send({
      from: 'info@xeel-ai-workshop.online',
      to: 'info@xeel-ai-workshop.online',
      subject: '🔔 Nuova registrazione Workshop IA Produzione',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Nuova Registrazione</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #EF7728; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="margin: 0; font-size: 20px;">🔔 Nuova Registrazione Workshop IA Produzione</h1>
          </div>
          
          <div style="background: #f9f9f9; padding: 20px; border-radius: 0 0 10px 10px;">
            <p><strong>Nuovo partecipante registrato al workshop IA per la produzione!</strong></p>
            
            <div style="background: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
              <p><strong>Nome:</strong> ${registration.firstName} ${registration.lastName}</p>
              <p><strong>Email:</strong> ${registration.email}</p>
              <p><strong>Telefono:</strong> ${registration.phone}</p>
              <p><strong>Azienda:</strong> ${registration.company}</p>
              <p><strong>Ruolo:</strong> ${registration.role}</p>
              <p><strong>Settore:</strong> ${registration.industry}</p>
              ${registration.interests && registration.interests.length > 0 ? 
                `<p><strong>Interessi:</strong> ${registration.interests.join(', ')}</p>` : ''}
            </div>
            
            <p style="font-size: 12px; color: #666;">
              Registrazione ricevuta il ${new Date().toLocaleString('it-IT')}
            </p>
          </div>
        </body>
        </html>
      `,
    });

    if (result.error) {
      console.error('❌ Errore Resend email admin:', result.error);
      return false;
    }
    console.log('✅ Email admin inviata con successo:', result);
    return true;
  } catch (error) {
    console.error('❌ Errore invio notifica admin:', error);
    return false;
  }
}