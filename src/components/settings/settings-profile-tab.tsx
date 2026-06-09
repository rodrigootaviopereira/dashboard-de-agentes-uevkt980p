import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

interface SettingsProfileTabProps {
  user: { name: string; email: string; created_at: string }
  defaultSquad: string
  onUserChange: (key: 'name' | 'email', value: string) => void
  onPrefChange: (key: 'default_squad', value: string) => void
}

export function SettingsProfileTab({
  user,
  defaultSquad,
  onUserChange,
  onPrefChange,
}: SettingsProfileTabProps) {
  const { toast } = useToast()

  const saveProfile = () => {
    localStorage.setItem('user', JSON.stringify(user))
    toast({
      title: 'Perfil atualizado!',
      description: 'Suas informações foram salvas com sucesso.',
    })
  }

  return (
    <Card className="animate-fade-in-up">
      <CardHeader>
        <CardTitle>Informações Pessoais</CardTitle>
        <CardDescription>Atualize seus dados básicos e foto de perfil.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16 border-2 border-border/50">
            <AvatarFallback className="text-xl bg-primary/10 text-primary font-semibold">
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .substring(0, 2)
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <Button
            variant="outline"
            onClick={() => toast({ description: 'Feature não disponível' })}
          >
            Trocar Foto
          </Button>
        </div>

        <div className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Nome Completo</Label>
            <Input
              id="name"
              value={user.name}
              onChange={(e) => onUserChange('name', e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={user.email} disabled className="bg-muted" />
            <p className="text-[12px] text-muted-foreground">
              Email não pode ser alterado em modo demo
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="squad">Squad Padrão</Label>
            <Select
              value={defaultSquad}
              onValueChange={(val) => onPrefChange('default_squad', val)}
            >
              <SelectTrigger id="squad">
                <SelectValue placeholder="Selecione o squad" />
              </SelectTrigger>
              <SelectContent>
                {[
                  'Todos',
                  'Sindico-Squad',
                  'Juridico-Squad',
                  'Sales-Squad',
                  'AIOX-Core',
                  'Agents-Guru',
                  'Claude-Code-Mastery',
                ].map((squad) => (
                  <SelectItem key={squad} value={squad}>
                    {squad}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground bg-muted/50 p-3 rounded-lg inline-block">
              Membro desde {user.created_at}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t pt-6 bg-muted/20 rounded-b-xl">
        <Button
          className="bg-[oklch(48%_0.15_242)] hover:bg-[oklch(43%_0.15_242)] text-white"
          onClick={saveProfile}
        >
          Salvar Alterações
        </Button>
      </CardFooter>
    </Card>
  )
}
