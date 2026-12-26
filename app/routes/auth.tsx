import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { usePuterStore } from '~/lib/putet'
export const meta = () => [
  { title: 'Resumind | Auth' },
  { name: 'description', content: 'Log into your account' },
]
export const Auth = () => {
  const { isLoading, auth } = usePuterStore()
  const location = useLocation()
  const next = location.search.split('next=')[1]
  const nevigate = useNavigate();
  useEffect(() => {
    if (auth.isAuthenticated) nevigate(next)
  }, [auth.isAuthenticated, next])
  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover bg-center min-h-screen flex flex-col items-center justify-center">
      <div className='geadient-border shadow-lg'>

        <section className='flex flex-col gap-8 bg-white rounded-2xl p-10'>

          <div className='flex flex-col item-center gap-2 text-center'>
            <h1>Wellcom</h1>
            <h2>log you account</h2>
          </div>
          <div>

            {isLoading ? (
              <button className='auth-button animate-pulse'>
                <p>Signing you in...</p>
              </button>
            ) : (
              <>
                {auth.isAuthenticated ? (
                  <button className='auth-button' onClick={auth.signOut}>
                    <p>Log Out</p>
                  </button>
                ) : (
                  <button className='auth-button' onClick={auth.signIn}>
                    <p>Log In</p>
                  </button>
                )}
              </>
            )}

          </div>
        </section>
      </div>
    </main>
  )
}

export default Auth
