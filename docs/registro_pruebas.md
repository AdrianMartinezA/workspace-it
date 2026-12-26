# Registro de pruebas: WorkSpace IT

Cada caso se anota con su resultado real al ejecutarlo. Si falla, se marca como **Fallida**, se abre una incidencia vinculada y, tras corregirla, se repite el caso junto con los casos cercanos del mismo módulo antes de marcarlo como **Superada**.

## Plantilla

| ID | Requisito | Acción o procedimiento | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|
| CP-XX | RF-XX | Pasos y datos de entrada | Respuesta, código HTTP o estado en MySQL | Lo observado al ejecutar | Pendiente / Superada / Fallida |

## Casos previstos

| ID | Requisito | Acción o procedimiento | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|
| CP-01 | RF-03 Crear una reserva | Como Empleado, buscar disponibilidad para el 20/01/2027 de 09:00 a 13:00 y reservar el puesto P-01 con un monitor | HTTP 201, reserva activa en MySQL y visible en «Mis reservas» | Sin ejecutar | Pendiente |
| CP-02 | RF-04 Rechazar solapamientos | Con CP-01 activa, otro usuario intenta reservar P-01 ese día de 11:00 a 15:00 | HTTP 409, ninguna fila nueva y aviso del conflicto | Sin ejecutar | Pendiente |
| CP-03 | RF-05 Modificar o cancelar reserva | Desde «Mis reservas», cancelar una reserva futura activa y reservar otro tramo libre de 15:00 a 18:00 | HTTP 200 OK, estado cambiado a cancelada, puesto libre de nuevo en la mañana y nuevo tramo guardado | Sin ejecutar | Pendiente |
| CP-04 | RF-02 Recurso en mantenimiento | El Técnico IT pone la Sala A en mantenimiento y un Empleado intenta reservarla | La sala no aparece libre y la API rechaza la reserva | Sin ejecutar | Pendiente |
| CP-05 | RF-06 Notificar una avería | Notificar una avería sobre el monitor de una reserva | Incidencia abierta, monitor averiado y visible en el panel IT | Sin ejecutar | Pendiente |
| CP-06 | RF-01 Acceso por roles | Con sesión de Empleado, llamar a `POST /api/usuarios` y abrir el panel de administración | HTTP 403, redirección al panel propio y sin cambios en la base de datos | Sin ejecutar | Pendiente |
| CP-07 | RF-07 Cupo y horario | El Administrador fija cupo 2 y horario de 08:00 a 20:00; un Empleado intenta una tercera reserva o reservar a las 21:30 | Ambas rechazadas con HTTP 422 indicando la regla | Sin ejecutar | Pendiente |

## Casos de prueba del calendario (Fase 5B)

Pruebas ejecutadas en el navegador el 22/12/2026, salvo CP-CAL-10, que es del 26/12/2026. Recurso: Sala Lovelace. Los días de las reservas se calculan desde la fecha actual, así que cambian si se repiten otro día.

| ID | Requisito | Acción o procedimiento | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|
| CP-CAL-01 | Febrero bisiesto | Elegir febrero de 2028 en los desplegables | 29 días y el 1 en martes | 29 días, el 1 en martes | Superada |
| CP-CAL-02 | Febrero no bisiesto | Elegir febrero de 2027 | 28 días y el 1 en lunes | 28 días, el 1 en lunes, 4 filas | Superada |
| CP-CAL-03 | Mes que empieza en domingo o en lunes | Elegir agosto de 2027 y febrero de 2027 | Agosto con 6 huecos y febrero sin huecos | 6 huecos en agosto y 0 en febrero | Superada |
| CP-CAL-04 | Paso de diciembre a enero | Desde diciembre de 2026, flecha derecha y luego izquierda | Enero de 2027 y vuelta a diciembre de 2026, con los desplegables al día | Título y desplegables correctos en los dos sentidos | Superada |
| CP-CAL-05 | Días no reservables | Clic en 24/12 (completo), 25/12 (festivo), 26/12 (sábado) y 21/12 (pasado) | No se seleccionan y la página explica el motivo | Ningún día seleccionado, campo fecha vacío y un mensaje distinto en cada caso | Superada |
| CP-CAL-06 | Cambio de selección | Clic en 23/12 y después en 28/12 | Solo queda seleccionado el 28 y se rellena la fecha | Seleccionado solo el 28, campo con 2026-12-28, tres franjas en el detalle y mensaje en consola | Superada |
| CP-CAL-07 | Resaltado | Pasar el ratón por 23/12 (parcial), 28/12 (seleccionado) y 24/12 (completo) | Solo se resalta el 23 | Se resalta el 23; el 28 y el 24 no cambian | Superada |
| CP-CAL-08 | Año fuera del desplegable | Desde diciembre de 2029, flecha derecha | Se añade 2030 al desplegable | Enero de 2030 visible y seleccionado | Superada |
| CP-CAL-09 | Fecha escrita a mano | Escribir 25/12/2026 en el campo fecha | El formulario no acepta un día no reservable | El formulario lo daba por válido | Fallida |
| CP-CAL-10 | Repetición de CP-CAL-09 | Con el campo ya de solo lectura, escribir 25/12/2026 | El campo no admite la fecha escrita | El campo sigue vacío y, con un día ya elegido, no cambia | Superada |

CP-CAL-09 falló: el campo fecha se podía escribir a mano y se saltaba el calendario. Se corrigió poniéndolo de solo lectura: ahora la fecha solo se puede elegir en el calendario (CP-CAL-10).
