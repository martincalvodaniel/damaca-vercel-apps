import PageLayout from "@/components/shared/PageLayout"
import AccountSettings from "@/features/settings/components/AccountSettings"
import ThemeSettings from "@/features/settings/components/ThemeSettings"

export default function SettingsPage() {
  return (
    <PageLayout navigationSubtitle="Configuración">
      <AccountSettings />
      <ThemeSettings />
    </PageLayout>
  )
}
