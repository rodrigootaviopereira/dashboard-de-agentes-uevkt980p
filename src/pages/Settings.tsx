import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Settings as SettingsIcon, User, Palette, Zap } from 'lucide-react'
import { SettingsProfileTab } from '@/components/settings/settings-profile-tab'
import { SettingsPreferencesTab } from '@/components/settings/settings-preferences-tab'
import { SettingsIntegrationsTab } from '@/components/settings/settings-integrations-tab'
import { useTheme } from '@/components/theme-provider'

export const defaultUser = {
  name: 'Rodrigo Otávio Pereira',
  email: 'rodrigo@example.com',
  created_at: '2026-06-09',
}

export const defaultPreferences = {
  dark_mode: false,
  default_squad: 'Todos',
  notify_on_error: true,
  notify_on_low_success_rate: true,
}

export default function Settings() {
  const { setTheme } = useTheme()
  const [user, setUser] = useState(defaultUser)
  const [preferences, setPreferences] = useState(defaultPreferences)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    const savedPrefs = localStorage.getItem('preferences')

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    } else {
      localStorage.setItem('user', JSON.stringify(defaultUser))
    }

    if (savedPrefs) {
      const parsedPrefs = JSON.parse(savedPrefs)
      setPreferences(parsedPrefs)
      setTheme(parsedPrefs.dark_mode ? 'dark' : 'light')
    } else {
      localStorage.setItem('preferences', JSON.stringify(defaultPreferences))
    }
  }, [setTheme])

  const updateUser = (key: keyof typeof user, value: string) => {
    setUser((prev) => ({ ...prev, [key]: value }))
  }

  const updatePreference = (key: string, value: any) => {
    setPreferences((prev) => {
      const newPrefs = { ...prev, [key]: value }
      if (key === 'dark_mode') setTheme(value ? 'dark' : 'light')
      localStorage.setItem('preferences', JSON.stringify(newPrefs))
      return newPrefs
    })
  }

  return (
    <div className="container max-w-[800px] py-8 mx-auto animate-fade-in-up px-4 md:px-0 transition-colors duration-200">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <SettingsIcon className="w-5 h-5" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">⚙️ Configurações</h1>
        </div>
        <p className="text-[12px] text-muted-foreground ml-[52px]">
          Gerencie seu perfil e preferências
        </p>
      </div>

      <Tabs defaultValue="perfil" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8 h-12">
          <TabsTrigger value="perfil" className="flex items-center gap-2 h-full">
            <User className="w-4 h-4 hidden sm:block" /> Perfil
          </TabsTrigger>
          <TabsTrigger value="preferencias" className="flex items-center gap-2 h-full">
            <Palette className="w-4 h-4 hidden sm:block" /> Preferências
          </TabsTrigger>
          <TabsTrigger value="integracoes" className="flex items-center gap-2 h-full">
            <Zap className="w-4 h-4 hidden sm:block" /> Integrações
          </TabsTrigger>
        </TabsList>

        <TabsContent value="perfil">
          <SettingsProfileTab
            user={user}
            defaultSquad={preferences.default_squad}
            onUserChange={updateUser}
            onPrefChange={updatePreference}
          />
        </TabsContent>

        <TabsContent value="preferencias">
          <SettingsPreferencesTab preferences={preferences} onChange={updatePreference} />
        </TabsContent>

        <TabsContent value="integracoes">
          <SettingsIntegrationsTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
