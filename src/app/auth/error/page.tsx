interface AuthErrorPageProps {
  searchParams: Promise<{ message?: string }>
}

export default async function AuthErrorPage({ searchParams }: AuthErrorPageProps) {
  const { message } = await searchParams

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="mb-2 text-xl font-bold">Authentication failed</h1>
        <p className="text-sm text-muted-foreground">
          {message ?? 'Something went wrong during sign-in. Please try again.'}
        </p>
      </div>
    </div>
  )
}
