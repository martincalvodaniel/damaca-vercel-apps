export const catalogSections = {
  content: "catalog-content",
  components: "components",
  examples: "examples",
  button: "button",
  iconButton: "icon-button",
  iconButtonPath: "/components/icon-button/",
  checkboxPath: "/components/checkbox/",
  comboBoxPath: "/components/combo-box/",
  collapsiblePath: "/components/collapsible/",
  codeBlockPath: "/components/code-block/",
  buttonPath: "/components/button/",
  textFieldPath: "/components/text-field/",
  subscriptionPath: "/examples/subscription/",
  foundations: "foundations",
} as const

export const catalogComponents = [
  {
    title: "CodeBlock",
    href: catalogSections.codeBlockPath,
    category: "actions",
    description: "codeBlock",
  },
  {
    title: "Collapsible",
    href: catalogSections.collapsiblePath,
    category: "actions",
    description: "collapsible",
  },
  {
    title: "Button",
    href: catalogSections.buttonPath,
    category: "actions",
    description: "button",
  },
  {
    title: "IconButton",
    href: catalogSections.iconButtonPath,
    category: "actions",
    description: "iconButton",
  },
  {
    title: "Checkbox",
    href: catalogSections.checkboxPath,
    category: "forms",
    description: "checkbox",
  },
  {
    title: "ComboBox",
    href: catalogSections.comboBoxPath,
    category: "forms",
    description: "comboBox",
  },
  {
    title: "TextField",
    href: catalogSections.textFieldPath,
    category: "forms",
    description: "textField",
  },
] as const
