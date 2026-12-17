# Mapa de necesidades

Un comerciante no empieza por la función: empieza por lo que quiere lograr
(«quiero vender rápido y que salga la boleta»). Este mapa ordena las skills
por esa necesidad y deja a la vista qué ya resuelve tu agente y qué falta.

Estados: **Lista** (publicada en este repositorio) · **En preparación** ·
**Falta** (espacio por completar; mientras tanto, escríbenos).

| # | Lo que quieres | Lo que logras | Dónde, en Finangher | Skill | Estado |
|---|---|---|---|---|---|
| 1 | Activar mis boletas y facturas | Emitir comprobantes electrónicos aceptados por SUNAT | Configuración › Facturación | [`activar-facturacion`](activar-facturacion/) | Lista |
| 2 | Vender rápido y que salga el comprobante | Con el DNI o el RUC aparece el nombre; cobras, das vuelto, imprimes o envías por WhatsApp | Operaciones | [`registrar-venta`](registrar-venta/) | Lista |
| 3 | Despachar un pedido | Proforma, venta, empacado, guía de remisión, rótulo, agencia, cobro del saldo y comprobante | Operaciones | [`registrar-venta`](registrar-venta/) (venta, proforma y anticipo) y después [`despachar-pedido`](despachar-pedido/), con [`emitir-guia`](emitir-guia/) y [`rastrear-envio`](rastrear-envio/) | Lista: probada en un entorno de prueba de Finangher con envío por Shalom |
| 4 | Saber dónde está mi envío | El estado del paquete en la agencia sin llamar | — | [`rastrear-envio`](rastrear-envio/) | Lista |
| 5 | Cargar mis productos | Tu catálogo ordenado según cómo vendes (unidad y caja, kilo y saco, talla y color, conjuntos), con variantes y precios, listo para vender | Mi catálogo | [`organizar-catalogo`](organizar-catalogo/) | Lista: organiza tu lista y registra catálogos chicos con tu «sí»; los grandes los carga el equipo de Finangher. Falta probarla de punta a punta con un negocio nuevo |
| 6 | Saber cuánto stock me queda | Stock por sucursal y total, kardex descargable, traslados entre almacenes | Inventario | — | Falta |
| 7 | No digitar mis compras | Las facturas que SUNAT ya conoce pasan a tu negocio y tu stock se actualiza | Conciliación | [`integrar-compras`](integrar-compras/) | Lista |
| 8 | Saber cuánto me deben y cuánto debo | Cuentas por cobrar y por pagar; si tu cliente o proveedor usa Finangher, ve el mismo saldo | Cuentas, Créditos | — | Falta |
| 9 | Saber cuánto entró hoy y por dónde | La caja del día: efectivo, Yape, Plin, transferencias | Cuentas | [`cuadrar-yapes`](cuadrar-yapes/) (que cada Yape tenga su foto y cada foto su Yape) | En parte: Yape lista; efectivo, Plin y transferencias faltan |
| 10 | Saber cómo me va | Vendido, comprado, al contado o a crédito, clientes que vuelven, productos más vendidos | Métricas | — | Falta |
| 11 | Vender por internet | Tu catálogo es tu tienda: aparece en Google y te escriben por WhatsApp | Mi catálogo, tienda | — | Falta |
| 12 | Que mi equipo me ayude | Invitar por correo, dar permisos, abrir sucursales | Equipo, Configuración › Sucursales | — | Falta |
| 13 | Cobrar lo mismo cada mes | Cobros recurrentes (alquileres, mensualidades) que se generan solos | Automatizaciones | — | Falta |
| 14 | Configurar mi negocio desde cero | Datos, sucursales, medios de pago y catálogo listos para operar | Configuración | — | Falta |
| 15 | Declarar mis impuestos | La declaración del mes y la del año presentadas en SUNAT, con tu «sí» antes de enviar | — | — | Falta. Punto de partida: [`declarar-renta-personal`](en-construccion/declarar-renta-personal/), solo para personas |
| 16 | Preparar varios envíos del día | Revisar datos y posibles duplicados, descargar el Excel de Shalom y los rótulos en PDF | Operaciones › En Curso | [`despachar-en-tanda`](despachar-en-tanda/) | Lista. Pendiente de prueba completa con un negocio real |

¿Tu necesidad no está en la lista? Escríbenos: la agregamos como un espacio
por completar.
