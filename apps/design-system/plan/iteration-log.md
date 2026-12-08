# Registro del catálogo

El [registro transversal de AGW-32](../../../plan/iteration-log.md#agw-32--esqueleto-del-sistema-de-diseño) reúne la evidencia del catálogo y del paquete compartido.

[Plan](master.md) · [Iteraciones](iterations.md)

## DS-02 — Publicación manual en Vercel

[Aceptación](iterations.md#ds-02--publicación-manual-en-vercel). El catálogo se configura con raíz en su workspace y exportación estática. Se versiona `git.deploymentEnabled: false` para aplicar la política de despliegue manual del monorepo.

El build local con `VERCEL_GIT_COMMIT_REF=main` y el filtro del catálogo completó la exportación. El manifiesto de salida declaró el nombre `design-system` y el modo `standalone`.
