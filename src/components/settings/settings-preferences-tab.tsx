import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Download, Trash2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useNavigate } from 'react-router-dom'

interface SettingsPreferencesTabProps {
  preferences: {
    dark_mode: boolean
    notify_on_error: boolean
    notify_on_low_success_rate: boolean
  }
  onChange: (
    key: 'dark_mode' | 'notify_on_error' | 'notify_on_low_success_rate',
    value: boolean,
  ) => void
}

export function SettingsPreferencesTab({ preferences, onChange }: SettingsPreferencesTabProps) {
  const { toast } = useToast()
  const navigate = useNavigate()

  const handleDownloadData = () => {
    const data = {
      user: JSON.parse(localStorage.getItem('user') || '{}'),
      preferences: JSON.parse(localStorage.getItem('preferences') || '{}'),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'meus-dados.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleClearCache = () => {
    if (window.confirm('Tem certeza que deseja limpar o cache local?')) {
      localStorage.removeItem('user')
      localStorage.removeItem('preferences')
      localStorage.removeItem('aiox_user')
      toast({ title: 'Cache limpo', description: 'Você foi desconectado.' })
      navigate('/login')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <Card>
        <CardHeader>
          <CardTitle>Aparência</CardTitle>
          <CardDescription>Customize como o painel é exibido para você.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-row items-center justify-between rounded-lg border p-4 transition-colors">
            <div className="space-y-0.5">
              <Label className="text-base">Tema Escuro</Label>
              <p className="text-sm text-muted-foreground">Ative para reduzir o cansaço visual.</p>
            </div>
            <Switch
              checked={preferences.dark_mode}
              onCheckedChange={(c) => onChange('dark_mode', c)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notificações</CardTitle>
          <CardDescription>Escolha quais alertas deseja receber.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start space-x-3 rounded-lg border p-4 transition-colors">
            <Checkbox
              id="notify-error"
              checked={preferences.notify_on_error}
              onCheckedChange={(c: boolean) => onChange('notify_on_error', c)}
            />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor="notify-error" className="cursor-pointer font-medium">
                Avisar quando execução falha
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                Receba alertas imediatos de erros críticos.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 rounded-lg border p-4 transition-colors">
            <Checkbox
              id="notify-rate"
              checked={preferences.notify_on_low_success_rate}
              onCheckedChange={(c: boolean) => onChange('notify_on_low_success_rate', c)}
            />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor="notify-rate" className="cursor-pointer font-medium">
                Avisar se taxa de sucesso cai abaixo de 80%
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                Monitoramento proativo do desempenho dos agentes.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dados e Privacidade</CardTitle>
          <CardDescription>Gerencie seus dados armazenados localmente.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <Button variant="outline" onClick={handleDownloadData} className="w-full sm:w-auto">
            <Download className="w-4 h-4 mr-2" />
            Baixar Meus Dados
          </Button>
          <Button
            variant="outline"
            className="w-full sm:w-auto text-destructive border-destructive/30 hover:bg-destructive/10"
            onClick={handleClearCache}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Limpar Cache Local
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
