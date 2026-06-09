import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 text-center transition-colors duration-200">
      <div className="max-w-md w-full space-y-6 animate-fade-in-up">
        <h1
          className="font-black tracking-tighter text-[oklch(48%_0.15_242)]/80 drop-shadow-sm"
          style={{ fontSize: 'clamp(6rem, 20vw, 8rem)' }}
        >
          404
        </h1>
        <h2 className="text-3xl font-bold text-foreground">Página não encontrada</h2>
        <p className="text-base text-muted-foreground">
          A página que você está procurando não existe ou foi removida.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto bg-[oklch(48%_0.15_242)] hover:bg-[oklch(43%_0.15_242)] text-white transition-colors"
            size="lg"
          >
            ← Voltar para Home
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="w-full sm:w-auto"
            size="lg"
          >
            🏠 Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}
