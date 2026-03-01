import { SanityLive } from '@/sanity/lib/live'
import { ClerkProvider } from '@clerk/nextjs'
import React from 'react'
import { Providers } from './providers'
import { Toaster } from '@/components/ui/sonner'
import { Header } from '@/components/Headers'
import { ChatStoreProvider } from '@/lib/store/chat-store-provider'
import { CartSheet } from '@/components/app/CartSheet'
import { ChatSheet } from '@/components/app/ChatSheet'
import { AppShell } from '@/components/app/AppShell'

function Layout({ children }: { children: React.ReactNode }) {
  return (


    <ClerkProvider>
      <Providers>
        <ChatStoreProvider>
          <AppShell>
            <Header />
            <main>{children}</main>
          </AppShell>
          <CartSheet />
          <ChatSheet />
          <Toaster position="bottom-center" />
          <SanityLive />
        </ChatStoreProvider>
      </Providers>
    </ClerkProvider>

  )
}

export default Layout