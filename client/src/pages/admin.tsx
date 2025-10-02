import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Users, Building, Phone, Mail } from "lucide-react";

type Registration = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  industry: string;
  interests: string[] | null;
  privacyAccepted: boolean;
  marketingConsent: boolean;
};

export default function Admin() {
  const { data: registrations, isLoading } = useQuery<Registration[]>({
    queryKey: ['/api/registrations'],
    queryFn: async () => {
      const response = await fetch('/api/registrations');
      if (!response.ok) throw new Error('Failed to fetch registrations');
      return response.json();
    },
  });

  const exportToCSV = () => {
    if (!registrations) return;
    
    const csvContent = [
      ['Nome', 'Cognome', 'Email', 'Telefono', 'Azienda', 'Ruolo', 'Settore', 'Interessi', 'Privacy', 'Marketing'].join(','),
      ...registrations.map(reg => [
        reg.firstName,
        reg.lastName,
        reg.email,
        reg.phone,
        reg.company,
        reg.role,
        reg.industry,
        reg.interests?.join('; ') || '',
        reg.privacyAccepted ? 'Sì' : 'No',
        reg.marketingConsent ? 'Sì' : 'No'
      ].map(field => `"${field}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `workshop-registrations-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">Caricamento registrazioni...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Pannello Amministrativo</h1>
              <p className="text-gray-600">Workshop AI - Registrazioni</p>
            </div>
            <div className="flex gap-4">
              <Button onClick={exportToCSV} className="bg-brand-orange hover:bg-brand-dark-orange">
                <Download className="mr-2" size={16} />
                Esporta CSV
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Totale Registrazioni</CardTitle>
              <Users className="h-4 w-4 text-brand-orange" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{registrations?.length || 0}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Consenso Marketing</CardTitle>
              <Mail className="h-4 w-4 text-brand-orange" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {registrations?.filter(r => r.marketingConsent).length || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Settori Diversi</CardTitle>
              <Building className="h-4 w-4 text-brand-orange" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Set(registrations?.map(r => r.industry)).size || 0}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista Registrazioni</CardTitle>
          </CardHeader>
          <CardContent>
            {!registrations || registrations.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nessuna registrazione ancora</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Nome</th>
                      <th className="text-left p-2">Email</th>
                      <th className="text-left p-2">Telefono</th>
                      <th className="text-left p-2">Azienda</th>
                      <th className="text-left p-2">Ruolo</th>
                      <th className="text-left p-2">Settore</th>
                      <th className="text-left p-2">Interessi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((reg) => (
                      <tr key={reg.id} className="border-b hover:bg-gray-50">
                        <td className="p-2">{reg.firstName} {reg.lastName}</td>
                        <td className="p-2">{reg.email}</td>
                        <td className="p-2">{reg.phone}</td>
                        <td className="p-2">{reg.company}</td>
                        <td className="p-2">{reg.role}</td>
                        <td className="p-2">{reg.industry}</td>
                        <td className="p-2">{reg.interests?.join(', ') || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}