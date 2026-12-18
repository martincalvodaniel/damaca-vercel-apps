# Puntos de uso originales de IconButton

Lista de trabajo para migrar los botones de icono de las apps a `@damaca/ui/icon-button`. Reúne 94 referencias de las 52 entradas del inventario y se organiza por app. Los números corresponden a los grupos de la galería. Los enlaces fijan la revisión original `b47f45c` para poder localizar los controles aunque se muevan.

Cada fila enlaza al punto de partida del inventario. Si la fila describe varias acciones, revisa los usos de ese componente o patrón en la app antes de marcarla. El inventario incluye enlaces con solo icono y controles cuyo texto se oculta en móvil. Comprueba qué variante corresponde a cada caso y conserva la acción, el nombre accesible y la navegación por teclado.

En `design-system`, el selector de tema ya utiliza el componente compartido. En `damaca-hub`, `damaca-pocs` y `lbdp` el inventario no identificó controles de este tipo.

## billing-poc

- [ ] **02** · Crear cupón. Añadir registro, plantilla, encargo, cocción o concepto. [WordpressCouponsHeader.tsx:27](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/wordpress/components/WordpressCouponsHeader.tsx#L27)
- [ ] **03** · Ajustar cantidades numéricas. [NumberStepperInput.tsx:65](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/ui/NumberStepperInput.tsx#L65)
- [ ] **04** · Guardar formularios o confirmar acciones. [FormHeader.tsx:28](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/absences/components/form/FormHeader.tsx#L28)
- [ ] **06** · Cancelar formulario. [FormHeader.tsx:40](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/absences/components/form/FormHeader.tsx#L40)
- [ ] **07** · Cerrar menú, diálogo, selector o notificación. [MobileMenuOverlay.tsx:56](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/shared/MobileMenuOverlay.tsx#L56)
- [ ] **08** · Limpiar búsqueda o valor del campo. [ClientQueryInput.tsx:149](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/shared/ClientQueryInput.tsx#L149)
- [ ] **09** · Quitar concepto del pago. [PaymentConceptsList.tsx:137](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/payments/components/month/PaymentConceptsList.tsx#L137)
- [ ] **10** · Editar cliente, sugerencia, producto, plantilla, registro, encargo o cocción. [ClientTableRow.tsx:127](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/clients/components/ClientTableRow.tsx#L127)
- [ ] **11** · Eliminar pago, cliente, producto, sugerencia, evento, asistente, plantilla, cupón, registro, encargo, cocción o enlace de factura. [PaymentRow.tsx:284](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/payments/components/month/PaymentRow.tsx#L284)
- [ ] **12** · Duplicar pago o evento. [PaymentRow.tsx:276](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/payments/components/month/PaymentRow.tsx#L276)
- [ ] **13** · Copiar correo o teléfono de facturación o correos de asistentes. Muestra confirmación. [WordpressOrderDetailsModal.tsx:48](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/wordpress/components/WordpressOrderDetailsModal.tsx#L48)
- [ ] **16** · Volver al paso anterior. [ReduceInvoiceCounterModal.tsx:139](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/invoices/components/ReduceInvoiceCounterModal.tsx#L139)
- [ ] **17** · Mes o año anterior/siguiente. También por bloque de años o pago. [MonthPicker.tsx:66](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/payments/components/month/MonthPicker.tsx#L66)
- [ ] **18** · Volver al mes o año actual. [GoToCurrentButton.tsx:13](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/ui/GoToCurrentButton.tsx#L13)
- [ ] **19** · Abrir menú móvil. [NavigationBar.tsx:148](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/shared/NavigationBar.tsx#L148)
- [ ] **27** · Abrir PDF de la tarjeta regalo (enlace). [WordpressCouponsTable.tsx:92](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/wordpress/components/WordpressCouponsTable.tsx#L92)
- [ ] **31** · Recargar pedidos o cupones de WordPress. [WordpressOrdersHeader.tsx:23](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/wordpress/components/WordpressOrdersHeader.tsx#L23)
- [ ] **43** · Generar en efectivo desde una acción de pago o cupón. [PaymentActions.tsx:81](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/shared/PaymentActions.tsx#L81)
- [ ] **44** · Generar con tarjeta desde una acción de pago o cupón. [PaymentActions.tsx:91](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/shared/PaymentActions.tsx#L91)
- [ ] **45** · Generar una transferencia desde una acción de pago o cupón. [PaymentActions.tsx:101](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/shared/PaymentActions.tsx#L101)
- [ ] **46** · Abrir un pago ya generado. [PaymentActions.tsx:70](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/components/shared/PaymentActions.tsx#L70)
- [ ] **47** · Filtrar por presencia de factura o recibo. [PaymentRow.tsx:120](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/billing-poc/src/features/payments/components/month/PaymentRow.tsx#L120)

## card-wars

- [ ] **03** · Sumar o restar vidas (con el valor del ajuste). [game-play.tsx:85](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/card-wars/src/features/game/components/game-play.tsx#L85)
- [ ] **06** · Cancelar partida nueva. [new-game-form.tsx:97](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/card-wars/src/features/game/components/new-game-form.tsx#L97)

## dalis-home-management

- [ ] **02** · Nueva tarea (móvil). [household-tasks-board.tsx:258](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/household-tasks-board.tsx#L258)
- [ ] **03** · Cambiar cantidad de compra. [quantity-input-stepper.tsx:146](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/components/ui/quantity-input-stepper.tsx#L146)
- [ ] **04** · Confirmar o guardar un diálogo. [dialog-header.tsx:51](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/components/ui/dialog-header.tsx#L51)
- [ ] **06** · Cancelar acción de diálogo. [dialog-header.tsx:28](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/components/ui/dialog-header.tsx#L28)
- [ ] **08** · Limpiar búsqueda. [search-input.tsx:39](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/components/ui/search-input.tsx#L39)
- [ ] **09** · Quitar un lugar de compra o eliminar un producto. [purchase-place-field.tsx:140](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/catalog/components/purchase-place-field.tsx#L140)
- [ ] **10** · Editar tarea, programación o ejecución (móvil). [task-card.tsx:129](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/task-card.tsx#L129)
- [ ] **11** · Eliminar programación o ejecución (móvil). [task-day-list.tsx:126](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/task-day-list.tsx#L126)
- [ ] **17** · Semana anterior/siguiente (enlace) o mes en tareas. [meal-plan-page.tsx:77](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/meal-planning/components/meal-plan-page.tsx#L77)
- [ ] **23** · Quitar el filtro por lugar de compra. [purchase-place-filter.tsx:45](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/catalog/components/purchase-place-filter.tsx#L45)
- [ ] **37** · Cambiar estado de una tarea. También marcar compra. [task-day-list.tsx:93](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/task-day-list.tsx#L93)
- [ ] **38** · Programar tarea o mover una programación ya creada (móvil). [task-card.tsx:114](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/task-card.tsx#L114)
- [ ] **39** · Registrar una tarea o marcar un plato como ejecutado. [task-card.tsx:121](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/task-card.tsx#L121)
- [ ] **40** · Abrir histórico de una tarea (móvil). [task-card.tsx:138](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/task-card.tsx#L138)
- [ ] **41** · Archivar o restaurar una tarea (móvil). [task-card.tsx:146](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/task-card.tsx#L146)
- [ ] **42** · Alternar la vista (móvil). [household-tasks-board.tsx:269](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-home-management/src/features/household-tasks/components/household-tasks-board.tsx#L269)

## dalis-tasks-events

- [ ] **02** · Crear tarea, plan o evento. [create-item-button.tsx:3](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-tasks-events/src/components/shared/create-item-button.tsx#L3)
- [ ] **04** · Guardar tarea, plan o evento. [item-editor-header.tsx:34](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-tasks-events/src/components/ui/item-editor-header.tsx#L34)
- [ ] **06** · Cancelar edición. [item-editor-header.tsx:14](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-tasks-events/src/components/ui/item-editor-header.tsx#L14)
- [ ] **09** · Eliminar tarea, plan o evento. [row-actions.tsx:43](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-tasks-events/src/components/ui/row-actions.tsx#L43)
- [ ] **10** · Editar tarea, plan o evento. [row-actions.tsx:19](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-tasks-events/src/components/ui/row-actions.tsx#L19)
- [ ] **17** · Restar o sumar un día. [civil-date-input.tsx:40](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-tasks-events/src/components/ui/civil-date-input.tsx#L40)
- [ ] **37** · Cambiar estado de tarea, evento, cita o nota. [plan-completion-button.tsx:41](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/dalis-tasks-events/src/features/plans/components/plan-completion-button.tsx#L41)

## damaca-digest

- [ ] **04** · Aplicar filtros, guardar artículo o confirmar borrado. [search-dialog.tsx:86](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/components/ui/search-dialog.tsx#L86)
- [ ] **06** · Salir sin guardar o cancelar borrado. [article-editor.tsx:124](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/article-editor.tsx#L124)
- [ ] **07** · Cerrar diálogo de búsqueda o filtros. [search-dialog.tsx:94](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/components/ui/search-dialog.tsx#L94)
- [ ] **08** · Quitar filtros activos. El diálogo usa papelera y Temas usa aspa. [library-active-filters.tsx:75](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/library-active-filters.tsx#L75)
- [ ] **10** · Editar artículo (enlace). [article-detail.tsx:123](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/article-detail.tsx#L123)
- [ ] **11** · Eliminar artículo o tema. [article-delete-button.tsx:16](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/article-delete-button.tsx#L16)
- [ ] **13** · Copiar prompt. [chatgpt-handoff.tsx:68](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/sharing/chatgpt-handoff.tsx#L68)
- [ ] **14** · Pegar enlace para guardar. [capture-link-form.tsx:63](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/sharing/capture-link-form.tsx#L63)
- [ ] **15** · Preparar prompt. [capture-link-form.tsx:75](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/sharing/capture-link-form.tsx#L75)
- [ ] **21** · Abrir búsqueda de artículos o temas. [search-button.tsx:11](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/components/ui/search-button.tsx#L11)
- [ ] **22** · Abrir filtros y orden de la biblioteca. [library-filters.tsx:56](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/library-filters.tsx#L56)
- [ ] **24** · Abrir el enlace original del artículo. [article-detail.tsx:74](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/article-detail.tsx#L74)
- [ ] **25** · Descargar artículo en Markdown. [article-detail.tsx:107](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/article-detail.tsx#L107)
- [ ] **26** · Descargar artículo en JSON. [article-detail.tsx:115](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/article-detail.tsx#L115)
- [ ] **28** · Alternar estrella vacía y rellena. [article-detail.tsx:85](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/article-detail.tsx#L85)
- [ ] **29** · Alternar pendiente, leyendo y leído. [article-detail.tsx:96](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/articles/components/article-detail.tsx#L96)
- [ ] **30** · Abrir ChatGPT, con o sin copiar el prompt. [chatgpt-handoff.tsx:80](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-digest/src/features/sharing/chatgpt-handoff.tsx#L80)

## damaca-secrets

- [ ] **02** · Añadir entrada. [vault-entries.tsx:159](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/vault-entries.tsx#L159)
- [ ] **05** · Guardar entrada. [vault-entries.tsx:102](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/vault-entries.tsx#L102)
- [ ] **06** · Cancelar edición o configuración. [vault-entries.tsx:110](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/vault-entries.tsx#L110)
- [ ] **10** · Editar entrada. [entry-detail.tsx:55](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/entry-detail.tsx#L55)
- [ ] **11** · Eliminar entrada. [entry-detail.tsx:65](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/entry-detail.tsx#L65)
- [ ] **13** · Copiar usuario, contraseña o código de recuperación. [entry-detail.tsx:81](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/entry-detail.tsx#L81)
- [ ] **15** · Desbloquear bóveda. [unlock-form.tsx:67](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/unlock-form.tsx#L67)
- [ ] **16** · Volver a la bóveda. [entry-detail.tsx:45](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/entry-detail.tsx#L45)
- [ ] **31** · Recargar bóveda. [vault-screen.tsx:98](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/vault-screen.tsx#L98)
- [ ] **32** · Bloquear la bóveda en línea o sin conexión. [vault-screen.tsx:48](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/vault-screen.tsx#L48)
- [ ] **33** · Aprobar solicitud o conceder acceso desde administración. [request-review-form.tsx:25](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/admin/components/request-review-form.tsx#L25)
- [ ] **34** · Rechazar solicitud o revocar acceso. [request-review-form.tsx:34](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/admin/components/request-review-form.tsx#L34)
- [ ] **35** · Mostrar u ocultar contraseña. En el formulario también se puede ver brevemente. [entry-detail.tsx:99](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/entry-detail.tsx#L99)
- [ ] **36** · Generar contraseña de una entrada. [entry-form.tsx:84](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/damaca-secrets/src/features/vault/components/entry-form.tsx#L84)

## design-system

- [x] **01** · Cambiar el tema del catálogo. [catalog-frame.tsx:159](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/design-system/src/components/catalog-frame.tsx#L159)

## ebrias-patanes-del-jurado

- [ ] **02** · Añadir asistente, coche, bloque de asistencia o bloque en la guía. [attendance-form.tsx:175](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/eventos/26-12-30-nochevieja-letux/attendance-form.tsx#L175)
- [ ] **04** · Confirmar acción o guardar el nombre de la compra. [feedback.tsx:39](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/features/feedback/feedback.tsx#L39)
- [ ] **06** · Cancelar confirmación, selector, compra o edición de votación. [feedback.tsx:31](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/features/feedback/feedback.tsx#L31)
- [ ] **07** · Cerrar aviso o selector de asistentes. [feedback.tsx:85](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/features/feedback/feedback.tsx#L85)
- [ ] **08** · Limpiar búsqueda de disfraces. [costume-picker.tsx:116](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/features/costumes/costume-picker.tsx#L116)
- [ ] **09** · Quitar asistente o bloque. Quitar miembro, bloque de guía o producto de la lista. [attendance-form.tsx:508](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/eventos/26-12-30-nochevieja-letux/attendance-form.tsx#L508)
- [ ] **10** · Editar bloque de asistencia o tapa. [attendance-form.tsx:582](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/eventos/26-12-30-nochevieja-letux/attendance-form.tsx#L582)
- [ ] **11** · Eliminar tapa. [controls.tsx:79](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/eventos/26-12-30-nochevieja-letux/tapas/controls.tsx#L79)
- [ ] **20** · Cambiar de vista de administrador a vista de miembro. [layout.tsx:38](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/layout.tsx#L38)
- [ ] **48** · Arrastrar productos y cambiar su nivel. [shopping-list.tsx:177](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/features/shopping/shopping-list.tsx#L177)
- [ ] **49** · Mover un bloque en la guía del evento. [guide-editor.tsx:334](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/eventos/26-12-30-nochevieja-letux/guide-editor.tsx#L334)
- [ ] **50** · Encender o silenciar la música del evento. [event-music.tsx:23](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/eventos/26-12-30-nochevieja-letux/event-music.tsx#L23)
- [ ] **51** · Decir «Lumos» al micrófono. [lumos-gate.tsx:91](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/eventos/26-12-30-nochevieja-letux/lumos-gate.tsx#L91)
- [ ] **52** · Puntuar las cuatro categorías de tapas a la vez. [controls.tsx:230](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/ebrias-patanes-del-jurado/src/app/eventos/26-12-30-nochevieja-letux/tapas/controls.tsx#L230)

## pocha-score

- [ ] **03** · Ajustar el valor en el marcador. [number-stepper.tsx:41](https://github.com/martincalvodaniel/damaca-vercel-apps/blob/b47f45cc0ac890fc35d46c0a39f0e0e40720a322/apps/pocha-score/src/features/home/components/number-stepper.tsx#L41)
