import type { Language } from '@/lib/locale'

/** Worked examples for the lesson body; use harmless lab data and owned systems only. */
export const LESSON_EXAMPLES: Record<string, Record<Language, string>> = {
  'hardware-fundamentals': {
    en: 'A desktop powers on but shows no image. 1) Check the monitor input and cable. 2) Power off and reseat RAM, then test one module at a time. 3) Remove nonessential peripherals and observe motherboard indicators. Change one item per test and record the result.',
    es: 'Una computadora enciende, pero no muestra imagen. 1) Revisa la entrada del monitor y el cable. 2) Apaga el equipo y vuelve a insertar la RAM; prueba un módulo a la vez. 3) Retira periféricos no esenciales y observa los indicadores de la placa. Cambia una cosa por prueba y registra el resultado.',
  },
  'windows-10-11': {
    en: 'A new laptop must be prepared for a user. 1) Confirm the device and Windows edition meet requirements. 2) Install from trusted media, then drivers and updates. 3) Create the approved account, verify encryption and recovery, and test sign-in before delivery.',
    es: 'Hay que preparar una laptop para una persona. 1) Confirma que el equipo y la edición de Windows cumplen los requisitos. 2) Instala desde medios confiables y aplica controladores y actualizaciones. 3) Crea la cuenta aprobada, verifica cifrado y recuperación, y prueba el acceso antes de entregarla.',
  },
  'linux-fundamentals': {
    en: 'Find why a test service is not running. 1) Use `systemctl status` to inspect its state. 2) Read recent logs with `journalctl -u SERVICE`. 3) Check the process, port, and file permissions before restarting; note the exact error instead of changing several settings at once.',
    es: 'Investiga por qué no inicia un servicio de prueba. 1) Consulta su estado con `systemctl status`. 2) Lee los registros recientes con `journalctl -u SERVICIO`. 3) Revisa proceso, puerto y permisos antes de reiniciar; anota el error exacto y no cambies varios ajustes a la vez.',
  },
  'macos-fundamentals': {
    en: 'A managed Mac cannot open a required app. 1) Confirm the user is signed in to the expected account. 2) Check System Settings for privacy approval and available updates. 3) If device management controls the app, inspect its deployment status rather than bypassing the organization policy.',
    es: 'Una Mac administrada no abre una app necesaria. 1) Confirma que la persona usa la cuenta esperada. 2) Revisa en Configuración del Sistema los permisos de privacidad y actualizaciones. 3) Si la administración controla la app, verifica su estado de instalación; no eludas las políticas de la organización.',
  },
  'networking-basics': {
    en: 'One workstation cannot reach a web service. 1) Confirm link and IP configuration. 2) Ping the local gateway. 3) Resolve the service name and test its port. The first failed step narrows the fault to the device, local network, name service, or destination.',
    es: 'Una estación no llega a un servicio web. 1) Confirma enlace y configuración IP. 2) Prueba la puerta de enlace local. 3) Resuelve el nombre y prueba el puerto del servicio. El primer paso que falla orienta hacia el equipo, la red local, DNS o el destino.',
  },
  'tcp-ip': {
    en: 'A client opens `https://example.test`. 1) DNS returns an address. 2) IP routes packets toward that address. 3) TCP establishes a connection; TLS then protects the HTTP exchange. If DNS works but TCP times out, investigate routing or filtering rather than changing the name record.',
    es: 'Un cliente abre `https://example.test`. 1) DNS devuelve una dirección. 2) IP enruta paquetes hacia ella. 3) TCP establece la conexión y TLS protege el intercambio HTTP. Si DNS funciona pero TCP agota el tiempo, investiga rutas o filtros antes de cambiar el registro.',
  },
  'osi-model': {
    en: 'A user can ping a server but cannot load its website. Physical and local network layers are likely working. Next verify DNS, TCP port 443, TLS negotiation, and the web service. This layered sequence avoids replacing a network cable when the actual fault is an application listener.',
    es: 'Una persona puede hacer ping al servidor, pero no abrir su sitio. Es probable que las capas física y local funcionen. Después verifica DNS, puerto TCP 443, negociación TLS y servicio web. Este orden evita cambiar un cable si el problema real es el servicio de aplicación.',
  },
  ipv4: {
    en: 'Host A is `192.168.10.25/24` and host B is `192.168.20.30/24`. Their network prefixes differ, so A sends traffic to its default gateway instead of directly ARPing for B. Check both masks and gateways before assuming the remote host is offline.',
    es: 'El host A es `192.168.10.25/24` y el B `192.168.20.30/24`. Sus prefijos de red difieren, así que A envía el tráfico a su gateway en lugar de buscar directamente la MAC de B. Comprueba máscaras y gateways antes de asumir que el otro host está apagado.',
  },
  ipv6: {
    en: 'A host has an address beginning `fe80::` and can reach neighbors but not the internet. That is a link-local address, valid only on its local link. Check for a global address, a default IPv6 route, DNS AAAA results, and IPv6 firewall policy.',
    es: 'Un host tiene una dirección `fe80::` y alcanza vecinos, pero no Internet. Es una dirección local al enlace, válida solo en ese segmento. Revisa si tiene dirección global, ruta IPv6 predeterminada, respuestas DNS AAAA y reglas de firewall IPv6.',
  },
  subnetting: {
    en: 'A lab needs four equal IPv4 networks from `192.168.8.0/24`. Borrow two host bits to make four `/26` subnets: `.0`, `.64`, `.128`, and `.192`. For each, calculate the network, usable host range, and broadcast address before assigning a device.',
    es: 'Un laboratorio necesita cuatro redes IPv4 iguales desde `192.168.8.0/24`. Toma dos bits de host para crear cuatro subredes `/26`: `.0`, `.64`, `.128` y `.192`. Calcula red, rango de hosts y broadcast de cada una antes de asignar direcciones.',
  },
  dns: {
    en: 'A site moved to a new server but some users see the old one. Compare the authoritative A record with the resolver’s answer, then check the record TTL and local cache. A cached answer can remain until expiry; changing the client’s hosts file hides rather than fixes the DNS issue.',
    es: 'Un sitio cambió de servidor, pero algunas personas aún llegan al anterior. Compara el registro A autoritativo con la respuesta del resolver y revisa TTL y caché local. Una respuesta guardada puede durar hasta vencer; editar `hosts` oculta el problema en vez de corregir DNS.',
  },
  dhcp: {
    en: 'A laptop receives a `169.254.x.x` address. It did not obtain a normal DHCP lease. Check the wireless or Ethernet link, confirm the correct VLAN, inspect DHCP scope availability, and verify any relay between the client network and server before setting a static address.',
    es: 'Una laptop recibe una dirección `169.254.x.x`: no obtuvo una concesión DHCP normal. Revisa el enlace, confirma la VLAN, verifica que el ámbito tenga direcciones disponibles y comprueba el relay entre la red del cliente y el servidor antes de configurar una IP estática.',
  },
  vpn: {
    en: 'A remote user connects to a VPN but cannot reach an internal app. Confirm the tunnel is authenticated, inspect its assigned routes, resolve the app name using the intended DNS server, and test the required port. Do not assume the encrypted tunnel grants authorization to every internal service.',
    es: 'Una persona remota conecta la VPN, pero no llega a una app interna. Confirma autenticación del túnel, revisa rutas asignadas, resuelve el nombre con el DNS previsto y prueba el puerto. El túnel cifrado no concede automáticamente autorización a todos los servicios internos.',
  },
  nat: {
    en: 'A private lab host needs a temporary inbound test. A port-forward can translate a public destination port to that host, but it also exposes a path through the boundary. Prefer a private VPN or local test network; if forwarding is approved, restrict source, port, time, and logging.',
    es: 'Un host de laboratorio privado necesita una prueba entrante temporal. Una redirección traduce un puerto público hacia ese equipo, pero también abre una ruta a través del límite. Prefiere VPN privada o red local; si se autoriza, limita origen, puerto, duración y registro.',
  },
  firewalls: {
    en: 'A test web server must accept HTTPS only from a lab subnet. Add an inbound TCP 443 allow rule scoped to that subnet, keep the default deny, and verify from an allowed and a disallowed host. Record the owner and remove the temporary rule after the exercise.',
    es: 'Un servidor de prueba debe aceptar HTTPS solo desde la subred del laboratorio. Añade una regla entrante TCP 443 limitada a esa subred, conserva denegación por defecto y prueba desde un host permitido y otro no permitido. Registra responsable y elimina la regla temporal.',
  },
  routing: {
    en: 'A host reaches its local subnet but not a remote lab. Check its default gateway, then inspect the router route for the remote prefix and the return route. A forward path without a return path still fails; use a controlled traceroute to identify the last responding hop.',
    es: 'Un host alcanza su subred, pero no un laboratorio remoto. Revisa su gateway, la ruta del router hacia el prefijo remoto y la ruta de retorno. Si existe ida pero no vuelta, la conexión falla; usa traceroute controlado para hallar el último salto que responde.',
  },
  switching: {
    en: 'Two devices on different VLANs cannot exchange traffic. Confirm each switch port’s VLAN and link state, then check that a router or Layer 3 switch has interfaces and policy for both VLANs. Same-switch placement does not remove the need for inter-VLAN routing.',
    es: 'Dos equipos en VLAN distintas no intercambian tráfico. Confirma VLAN y enlace de cada puerto; luego revisa que el router o switch de capa 3 tenga interfaces y políticas para ambas. Estar en el mismo switch no elimina la necesidad de routing entre VLAN.',
  },
  ssh: {
    en: 'An administrator adds a public key for a lab account. Keep the private key on the client, place only the public key in the account’s authorized keys, verify the server fingerprint, and test login before disabling password access. Never paste the private key into chat or a ticket.',
    es: 'Una persona administradora añade una clave pública a una cuenta de laboratorio. Conserva la clave privada en el cliente, instala solo la pública en las claves autorizadas, verifica la huella del servidor y prueba acceso antes de desactivar contraseña. No compartas la privada en chats ni tickets.',
  },
  powershell: {
    en: 'Report installed services on a test Windows machine: run `Get-Service`, filter with `Where-Object`, select `Name` and `Status`, then export the results. Review the output before writing changes; PowerShell objects preserve fields that would be lost in plain-text parsing.',
    es: 'Genera un reporte de servicios en Windows de prueba: ejecuta `Get-Service`, filtra con `Where-Object`, selecciona `Name` y `Status`, y exporta resultados. Revisa el archivo antes de modificar nada; los objetos de PowerShell conservan campos que se perderían al procesar texto plano.',
  },
  bash: {
    en: 'A script processes filenames from a folder. Use a quoted variable such as `"$file"`, check that the input exists, and write output to a separate directory. Test with spaces and an empty folder first; avoid `rm` until the selected paths are printed and reviewed.',
    es: 'Un script procesa nombres de archivos. Usa variables entre comillas, como `"$file"`, valida que exista la entrada y escribe en otra carpeta. Prueba primero con nombres que incluyan espacios y una carpeta vacía; no uses `rm` sin revisar las rutas seleccionadas.',
  },
  python: {
    en: 'Read a CSV of lab assets with Python’s `csv` module. Validate that each row has a hostname and owner, collect invalid rows separately, and produce a count by owner. This makes bad input visible instead of silently dropping records or overwriting the source file.',
    es: 'Lee un CSV de activos de laboratorio con el módulo `csv` de Python. Valida que cada fila tenga host y responsable, separa filas inválidas y cuenta activos por responsable. Así los datos incorrectos quedan visibles y no se descartan ni se sobrescribe el archivo original.',
  },
  automation: {
    en: 'Automate creation of test accounts from a reviewed list. First validate every row and show a dry-run plan; then create only missing accounts, log each result, and stop safely on errors. A second run should not create duplicates—this is idempotent behavior.',
    es: 'Automatiza cuentas de prueba a partir de una lista revisada. Valida cada fila y muestra un plan simulado; después crea solo cuentas faltantes, registra resultados y se detiene ante errores. La segunda ejecución no debe duplicarlas: ese comportamiento es idempotente.',
  },
  'cron-scheduler': {
    en: 'Schedule a report for 02:30 every day with cron as `30 2 * * *`. Use the full script path, a known working directory, and redirected logs. Check the host timezone and run the command manually as the same account before relying on the schedule.',
    es: 'Programa un reporte diario a las 02:30 con cron: `30 2 * * *`. Usa la ruta completa, un directorio conocido y redirección de logs. Comprueba la zona horaria y ejecuta manualmente el comando con la misma cuenta antes de depender del horario.',
  },
  'windows-server': {
    en: 'A file share is unavailable after a server restart. Check the server’s network profile, service state, share definition, NTFS permissions, and event logs in that order. Share permissions and file permissions both apply; the effective access is the more restrictive combination.',
    es: 'Un recurso compartido no está disponible tras reiniciar el servidor. Revisa perfil de red, servicio, definición del recurso, permisos NTFS y eventos en ese orden. Se aplican tanto permisos del recurso como del archivo; el acceso efectivo combina ambos y prevalece la restricción mayor.',
  },
  'active-directory': {
    en: 'A new employee needs access to one department share. Create or verify the account in the correct OU, add it to the approved access group, and test access after replication. Grant permissions to groups rather than directly to one user so review and removal remain manageable.',
    es: 'Una persona nueva necesita acceso a una carpeta departamental. Crea o verifica la cuenta en la OU correcta, añádela al grupo autorizado y prueba tras la replicación. Asigna permisos a grupos, no directamente a una persona, para facilitar revisión y revocación.',
  },
  'group-policy': {
    en: 'A pilot group should receive a screen-lock policy. Link the GPO to a test OU, scope it to the pilot group, refresh policy on a test client, and inspect the resulting policy report. Expand scope only after confirming both the intended setting and unaffected control machines.',
    es: 'Un grupo piloto debe recibir una política de bloqueo de pantalla. Vincula la GPO a una OU de prueba, limita el alcance al grupo, actualiza políticas e inspecciona el reporte en un cliente. Amplía el alcance solo tras verificar el ajuste y los equipos de control.',
  },
  'microsoft-365': {
    en: 'A user can sign in but cannot use a service. Check account status, assigned license and service plan, then the workload’s access settings and service health. Record the exact error and timestamp; changing a license without confirming the plan can create cost without restoring access.',
    es: 'Una persona inicia sesión, pero no usa un servicio. Revisa estado de cuenta, licencia y plan de servicio; luego configuración de acceso y estado del servicio. Registra error y hora exactos: cambiar la licencia sin confirmar el plan puede generar costo sin resolver el acceso.',
  },
  exchange: {
    en: 'A message was not delivered. Search message trace using sender, recipient, and time; inspect the event and any transport-rule or quarantine action. Confirm whether the message was rejected, deferred, or delivered to junk before changing mail-flow rules.',
    es: 'Un mensaje no llegó. Busca el rastreo con remitente, destinatario y hora; revisa el evento y posibles reglas o cuarentena. Confirma si fue rechazado, aplazado o enviado a correo no deseado antes de modificar reglas de flujo.',
  },
  sharepoint: {
    en: 'A contractor needs one project folder, not the whole site. Add the person to a project-specific group, verify inherited permissions, and use an expiring guest invitation if policy permits. Test with a least-privilege account and review external sharing after the project ends.',
    es: 'Un contratista necesita una carpeta de proyecto, no todo el sitio. Añádelo a un grupo específico, verifica permisos heredados y usa una invitación temporal si la política lo permite. Prueba con privilegio mínimo y revisa el acceso externo al finalizar el proyecto.',
  },
  onedrive: {
    en: 'A file appears on one device but not another. Check the sync icon and account on both devices, confirm the file is in the cloud, then inspect filename restrictions, storage quota, and client errors. Do not delete either copy until you know which version is current.',
    es: 'Un archivo aparece en un equipo, pero no en otro. Revisa icono de sincronización y cuenta, confirma que esté en la nube y verifica restricciones de nombre, cuota y errores del cliente. No borres ninguna copia hasta identificar cuál es la versión actual.',
  },
  'azure-ad': {
    en: 'A cloud app denies a signed-in user. Review the Entra sign-in log for conditional-access results, then check group assignment, app role, and resource permission. Distinguish authentication success from authorization; grant only the missing approved permission and verify with a new sign-in.',
    es: 'Una app en la nube rechaza a una persona que inició sesión. Revisa en Entra el resultado de acceso condicional, grupos, rol de app y permisos del recurso. Distingue autenticación de autorización; concede solo el permiso aprobado que falta y valida con un nuevo acceso.',
  },
  'virtualization-fundamentals': {
    en: 'Create an isolated VM for a test OS. Allocate modest CPU and memory, attach a virtual disk, and connect it to a host-only network. Confirm the guest has no route to production; take a snapshot before experiments, then delete the VM and its disks when finished.',
    es: 'Crea una máquina virtual aislada para probar un sistema. Asigna CPU y memoria moderadas, agrega disco virtual y conéctala a una red solo del host. Confirma que no tenga ruta a producción; toma una instantánea antes de experimentar y elimina VM y discos al terminar.',
  },
  'hyper-v': {
    en: 'A Hyper-V guest has no network. Check that its virtual NIC is connected to the intended virtual switch, confirm the switch type and host adapter, then inspect the guest IP and gateway. Avoid attaching an isolated malware lab to an external switch.',
    es: 'Una VM Hyper-V no tiene red. Revisa que su tarjeta virtual use el switch previsto, confirma tipo de switch y adaptador del host, y luego inspecciona IP y gateway invitados. No conectes un laboratorio aislado de malware a un switch externo.',
  },
  virtualbox: {
    en: 'A VirtualBox VM needs internet but must not accept inbound connections. Use NAT networking, verify the guest receives an address, and test outbound DNS and HTTPS. Avoid bridged mode unless the lab needs a first-class LAN device and the network owner has approved it.',
    es: 'Una VM VirtualBox necesita Internet sin aceptar conexiones entrantes. Usa NAT, verifica que reciba dirección y prueba DNS y HTTPS salientes. Evita modo puente salvo que el laboratorio necesite aparecer en la LAN y el responsable de red lo haya autorizado.',
  },
  vmware: {
    en: 'A guest is slow while the host is busy. Compare allocated vCPU and memory with actual host capacity, inspect datastore space and contention, and check snapshots. Remove obsolete snapshots after a verified backup; they can consume storage and reduce performance.',
    es: 'Una VM está lenta mientras el host está ocupado. Compara vCPU y memoria asignadas con capacidad real, revisa espacio y contención del datastore e inspecciona instantáneas. Elimina instantáneas obsoletas solo después de verificar un respaldo.',
  },
  docker: {
    en: 'Run a test web app in a container. Pull a trusted image, map only the needed local port, run as a non-root user when supported, and mount no host secrets. Inspect the logs and stop/remove the container after the exercise.',
    es: 'Ejecuta una app web de prueba en un contenedor. Descarga una imagen confiable, publica solo el puerto local necesario, usa usuario no root si se admite y no montes secretos del host. Revisa logs y detén y elimina el contenedor al finalizar.',
  },
  'docker-compose': {
    en: 'A local app needs a web service and a database. Define two services on a private Compose network, persist database files in a named volume, and expose only the web port to the host. Put credentials in a local secret mechanism, not in a committed compose file.',
    es: 'Una app local necesita web y base de datos. Define ambos servicios en una red privada de Compose, conserva los datos en un volumen con nombre y publica solo el puerto web. Guarda credenciales en un mecanismo local de secretos, no en un archivo versionado.',
  },
  kubernetes: {
    en: 'Deploy a harmless sample with one replica. Create a Deployment and Service, inspect Pods and events, then scale to two replicas and observe reconciliation. Use a local cluster, non-sensitive image, and restricted namespace; remove all resources after the lab.',
    es: 'Despliega una app de ejemplo inocua con una réplica. Crea Deployment y Service, inspecciona Pods y eventos, escala a dos y observa la reconciliación. Usa un clúster local, imagen no sensible y namespace restringido; elimina recursos al terminar.',
  },
  git: {
    en: 'Create a feature branch, change one file, inspect `git diff`, and commit the change. To integrate, merge the branch into the target and resolve any conflict by reviewing both versions. Use `git status` before and after; never force-push shared work without agreement.',
    es: 'Crea una rama de función, cambia un archivo, revisa `git diff` y confirma el cambio. Para integrarlo, mezcla la rama con la principal y resuelve conflictos comparando ambas versiones. Usa `git status` antes y después; no fuerces cambios compartidos sin acuerdo.',
  },
  github: {
    en: 'Open a pull request for a small documentation change. Explain the problem, list the change, and describe how you checked it. Request review, address feedback in new commits, and inspect required checks before merging; never include access tokens in the repository.',
    es: 'Abre un pull request para un cambio pequeño de documentación. Explica el problema, enumera el cambio y cómo lo verificaste. Solicita revisión, responde comentarios en nuevos commits y confirma los checks antes de integrar; nunca incluyas tokens en el repositorio.',
  },
  itil: {
    en: 'A service is down after a planned update. Record an incident to restore service, link related reports, and open a problem investigation for the root cause. Treat the rollback as a controlled change with owner, impact, approval, and verification.',
    es: 'Un servicio falla después de una actualización planificada. Registra un incidente para restaurarlo, relaciona reportes y abre una investigación de problema para hallar la causa. Gestiona la reversión como cambio controlado: responsable, impacto, aprobación y verificación.',
  },
  servicenow: {
    en: 'Create a sample incident for a lab outage. Record affected service, impact, urgency, reproduction steps, owner, and updates. Link related incidents instead of duplicating notes, then document the resolution and confirm the requester can use the service again.',
    es: 'Crea un incidente de prueba por una caída de laboratorio. Registra servicio afectado, impacto, urgencia, pasos, responsable y actualizaciones. Relaciona incidentes similares en lugar de duplicar notas; documenta la solución y confirma que el servicio funciona.',
  },
  jira: {
    en: 'Turn a broad task into a Jira issue with an outcome and acceptance criteria. Assign an owner, link dependencies, and move it through the team’s actual workflow. A completed status should mean the criteria were checked, not merely that work stopped.',
    es: 'Convierte una tarea amplia en una incidencia Jira con resultado y criterios de aceptación. Asigna responsable, relaciona dependencias y avanza según el flujo real del equipo. “Completada” debe significar que se verificaron criterios, no solo que el trabajo se detuvo.',
  },
  zendesk: {
    en: 'A customer reports that email is unavailable. Capture affected users, start time, error text, and recent changes; set priority from impact and urgency. Send a plain-language update, investigate with safe tests, and confirm recovery before closing the ticket.',
    es: 'Una persona reporta que el correo no funciona. Registra usuarios afectados, hora inicial, error y cambios recientes; asigna prioridad según impacto y urgencia. Envía una actualización clara, investiga con pruebas seguras y confirma recuperación antes de cerrar.',
  },
  azure: {
    en: 'Deploy a small lab resource group with a budget and tags. Assign a scoped role to the lab identity, inspect network exposure, and enable cost alerts. After learning, remove the resources and verify the deployment is gone; stopping a VM may not stop every charge.',
    es: 'Despliega un grupo pequeño de laboratorio con etiquetas y presupuesto. Asigna un rol limitado a la identidad del lab, inspecciona exposición de red y activa alertas de costo. Al terminar, elimina recursos y confirma que desaparecieron; detener una VM no siempre detiene todos los cargos.',
  },
  aws: {
    en: 'Create a practice role limited to reading one test bucket. Review the policy’s actions and resource ARN, assume the role, and confirm another bucket is denied. Remove the role after the exercise and check the account’s budget and activity log.',
    es: 'Crea un rol de práctica limitado a leer un bucket de prueba. Revisa acciones y ARN del recurso, asume el rol y confirma que otro bucket sea denegado. Elimina el rol al terminar y revisa presupuesto y registro de actividad de la cuenta.',
  },
  iam: {
    en: 'A script needs access to one object store. Give it a workload role that can read only the test bucket and required prefix; do not embed a human access key. Test allowed and denied actions, inspect audit events, and remove the temporary grant.',
    es: 'Un script necesita leer un almacén de objetos. Dale un rol de carga que permita solo el bucket y prefijo de prueba; no incrustes una clave personal. Prueba acciones permitidas y denegadas, revisa auditoría y elimina el permiso temporal.',
  },
  'cloud-storage': {
    en: 'Upload a non-sensitive test file to a private bucket, grant access to one lab role, and retrieve it using that identity. Confirm anonymous access is denied and lifecycle rules are understood. Delete the test object and verify the bucket policy after the exercise.',
    es: 'Sube un archivo de prueba no sensible a un bucket privado, permite acceso a un rol del lab y descárgalo con esa identidad. Confirma que acceso anónimo sea denegado y revisa reglas de ciclo de vida. Elimina el objeto y verifica la política al terminar.',
  },
  'cloud-networking': {
    en: 'Place a test web tier in a public subnet and a data tier in a private subnet. Allow HTTPS to the web tier and only the required app port from web to data. Verify denied paths too; a subnet label alone does not enforce this design.',
    es: 'Ubica una web de prueba en subred pública y datos en subred privada. Permite HTTPS hacia web y solo el puerto requerido desde web hacia datos. Verifica también rutas denegadas: el nombre de la subred no aplica controles por sí solo.',
  },
  'cloud-cost-management': {
    en: 'A lab budget alert fires unexpectedly. Group costs by service and tag, find unattached disks or idle compute, and compare usage with the estimate. Stop or remove only confirmed lab resources, then set a scheduled shutdown and verify the next bill view.',
    es: 'Una alerta de presupuesto se activa en un laboratorio. Agrupa costos por servicio y etiqueta; busca discos sueltos o cómputo inactivo y compara consumo con el estimado. Detén solo recursos confirmados del lab, programa apagado y verifica el siguiente reporte.',
  },
  'security-fundamentals': {
    en: 'A laptop contains confidential files and is lost. Identify the asset and data classification, report the incident, revoke active sessions, and use device-management controls to protect data. Document evidence and impact; do not attempt unauthorized tracking or access to personal accounts.',
    es: 'Se pierde una laptop con archivos confidenciales. Identifica activo y clasificación, reporta el incidente, revoca sesiones y usa controles de administración para proteger datos. Documenta evidencia e impacto; no intentes rastrear ni acceder a cuentas personales sin autorización.',
  },
  mfa: {
    en: 'A user receives an unexpected approval prompt. They should deny it, change the password from a trusted device, review sign-in activity, and report the event. Then verify registered factors and recovery methods; repeated prompts can indicate an attacker already knows the password.',
    es: 'Una persona recibe una solicitud MFA inesperada. Debe rechazarla, cambiar la contraseña desde un equipo confiable, revisar accesos y reportarla. Después verifica factores y recuperación; las solicitudes repetidas pueden indicar que alguien ya conoce la contraseña.',
  },
  bitlocker: {
    en: 'Before changing a laptop’s boot configuration, verify its BitLocker recovery key is escrowed and accessible to authorized support. Suspend protection only for the approved maintenance window, complete the change, resume protection, and confirm encryption status before returning the device.',
    es: 'Antes de cambiar el arranque de una laptop, confirma que la clave de recuperación BitLocker esté respaldada y disponible para soporte autorizado. Suspende protección solo durante el mantenimiento aprobado, aplica el cambio, reactívala y confirma cifrado antes de devolver el equipo.',
  },
  siem: {
    en: 'A SIEM alerts on repeated failed logins followed by a success. Confirm the account, source, timestamps, MFA result, and expected travel or automation; correlate nearby events. Preserve the query and evidence, then escalate according to the response plan rather than declaring compromise from one alert alone.',
    es: 'Un SIEM alerta por varios accesos fallidos seguidos de uno correcto. Confirma cuenta, origen, horas, MFA y actividad esperada; correlaciona eventos cercanos. Conserva consulta y evidencia, y escala según el plan sin declarar compromiso por una sola alerta.',
  },
  'incident-management': {
    en: 'A lab server may be compromised. Record the signal and scope, preserve relevant logs, isolate only under the response authority, and notify the incident lead. Track each action and evidence source, restore from a verified clean state, then capture lessons and control gaps.',
    es: 'Un servidor de laboratorio podría estar comprometido. Registra señal y alcance, preserva logs, aísla solo con autoridad de respuesta y avisa al responsable. Documenta acciones y fuentes, recupera desde un estado limpio verificado y registra aprendizajes y brechas.',
  },
  troubleshooting: {
    en: 'A printer stopped working after a change. Ask who is affected and when it began, reproduce once, inspect queue and connectivity, then compare with a known-good device. Test one likely cause at a time and verify printing with the requester before closing.',
    es: 'Una impresora falla después de un cambio. Pregunta a quién afecta y desde cuándo, reproduce una vez, revisa cola y conectividad y compara con un equipo funcional. Prueba una causa probable a la vez y valida la impresión con la persona antes de cerrar.',
  },
  communication: {
    en: 'Write a status update for a service outage: “The sign-in service is unavailable for the west region. We confirmed the identity provider is timing out; no data loss is known. We are testing recovery and will update in 20 minutes.” It separates impact, evidence, action, and next update.',
    es: 'Redacta una actualización de caída: “El inicio de sesión no funciona en la región oeste. Confirmamos que el proveedor de identidad agota el tiempo; no hay pérdida de datos conocida. Probamos recuperación y actualizaremos en 20 minutos”. Separa impacto, evidencia, acción y próximo aviso.',
  },
  documentation: {
    en: 'Document a safe service restart: prerequisites, exact command, expected status, log location, and rollback or escalation path. Ask a colleague to follow it on a test system without verbal help. Fix any ambiguous step before using the procedure during an incident.',
    es: 'Documenta un reinicio seguro: requisitos, comando exacto, estado esperado, ubicación de logs y ruta de reversión o escalamiento. Pide a otra persona que lo siga en un sistema de prueba sin ayuda verbal. Aclara cualquier paso ambiguo antes de una incidencia.',
  },
  'soft-skills-general': {
    en: 'Three tickets arrive at once: a single-user printer issue, a team-wide sign-in outage, and a planned request. Compare impact, urgency, and dependencies, communicate the order, and set expectations. Reassess if new evidence changes the risk.',
    es: 'Llegan tres tickets: impresora de una persona, caída de acceso para un equipo y una solicitud planificada. Compara impacto, urgencia y dependencias, comunica el orden y fija expectativas. Reevalúa si aparece evidencia que cambie el riesgo.',
  },
  'interview-preparation': {
    en: 'Answer “Tell me about a difficult outage” with a real situation, your assigned responsibility, the checks you performed, the verified outcome, and what you learned. Avoid claiming team work as solely yours; explain decisions and what you would improve.',
    es: 'Responde “Háblame de una caída difícil” con una situación real, tu responsabilidad, verificaciones realizadas, resultado confirmado y aprendizaje. No presentes como propio el trabajo del equipo; explica decisiones y qué mejorarías.',
  },
  'english-for-it': {
    en: 'Weak ticket: “Login broken. Please fix.” Better: “After the 2.4.1 deployment, users in the EU receive HTTP 403 when signing in. Steps: open /account, enter valid credentials, submit. Expected: dashboard loads. Actual: access denied. Reproduced in Chrome 131; Firefox works. No data loss observed. Workaround: use Firefox while we investigate.” Code-language examples: name a variable retryCount, a function fetchUser(), and a boolean hasPermission; write “Fix token refresh when the access token expires” as a commit. These choices help teammates understand intent without guessing.',
    es: 'Ticket débil: “Login broken. Please fix.” Mejor: “After the 2.4.1 deployment, users in the EU receive HTTP 403 when signing in. Steps: open /account, enter valid credentials, submit. Expected: dashboard loads. Actual: access denied. Reproduced in Chrome 131; Firefox works. No data loss observed. Workaround: use Firefox while we investigate.” El reporte especifica cuándo ocurre, quién está afectado, pasos, resultado esperado y real, evidencia y alternativa. En código, retryCount, fetchUser() y hasPermission expresan intención; un commit como “Fix token refresh when the access token expires” explica el cambio.',
  },
  'resume-linkedin': {
    en: 'Turn “helped with network problems” into evidence: “Documented and resolved 18 authorized lab connectivity incidents; used DNS and route checks to isolate causes; added a repeatable runbook.” Keep the claim measurable and only include work you can explain in an interview.',
    es: 'Convierte “ayudé con problemas de red” en evidencia: “Documenté y resolví 18 incidentes de conectividad en un laboratorio autorizado; usé verificaciones DNS y de rutas; añadí un procedimiento repetible”. Incluye solo resultados medibles que puedas defender en entrevista.',
  },
}
