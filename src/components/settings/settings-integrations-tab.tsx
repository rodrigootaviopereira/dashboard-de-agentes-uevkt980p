import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { LogOut, AlertTriangle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function SettingsIntegrationsTab() {
  const navigate = useNavigate()

  const handleLogout = () => {
    if (window.confirm('Tem certeza que quer sair?')) {
      localStorage.removeItem('aiox_user')
      localStorage.setItem('logged_in', 'false')
      navigate('/login')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['Slack', 'Webhook', 'Supabase'].map((integration) => (
          <Card
            key={integration}
            className="opacity-70 bg-muted/30 border-dashed transition-all hover:opacity-100"
          >
            <CardHeader>
              <CardTitle className="text-lg">{integration}</CardTitle>
              <CardDescription>Em desenvolvimento</CardDescription>
            </CardHeader>
            <CardContent>
              <Button disabled variant="secondary" className="w-full">
                Conectar
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-destructive/50 mt-8 shadow-sm">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Zona de Perigo
          </CardTitle>
          <CardDescription>Ações destrutivas para sua conta e sessão atual.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <Button variant="destructive" onClick={handleLogout} className="w-full sm:w-auto">
            <LogOut className="w-4 h-4 mr-2" />
            Sair Agora
          </Button>

          <Tooltip>
            <TooltipTrigger asChild>
              <div className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto text-destructive border-destructive/30 hover:bg-destructive/10"
                  disabled
                >
                  Deletar Conta
                </Button>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>Feature não disponível em modo demo</p>
            </TooltipContent>
          </Tooltip>
        </CardContent>
      </Card>
    </div>
  )
}
