"use client"

import { CodeExample } from "@/components/code-example"
import { SubscriptionForm } from "@/components/subscription-form"
import { useCatalogMessages } from "@/config/catalog-locale"

export function SubscriptionExample({ source }: { source: string }) {
  const { subscription } = useCatalogMessages()
  const code = `${source}

const messages = ${JSON.stringify(subscription.form, null, 2)}

export default function Example() {
  return (
    <div data-damaca-theme="light">
      <SubscriptionForm messages={messages} />
    </div>
  )
}
`

  return (
    <div className="component-section">
      <div className="section-intro">
        <p className="section-category">{subscription.category}</p>
        <h1>{subscription.title}</h1>
        <p>{subscription.introduction}</p>
      </div>
      <div className="subscription-example panel">
        <SubscriptionForm messages={subscription.form} />
        <CodeExample code={code} />
      </div>
    </div>
  )
}
