import { formatearPrecio } from '../../utils/formato'

// Factura del pedido: neto, IVA y total
const DetalleFactura = ({ factura }) => {
  return (
    <div className="px-space-md lg:px-space-lg py-space-md border-t border-surface-variant flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant">
      <div className="flex items-center justify-between">
        <span className="font-title-md text-title-md text-on-surface">Factura #{factura.id}</span>
        <span>{factura.fecha}</span>
      </div>
      <div className="flex items-center justify-between">
        <span>Neto (sin IVA)</span>
        <span className="text-on-surface">{formatearPrecio(factura.subtotal)}</span>
      </div>
      <div className="flex items-center justify-between">
        <span>IVA incluido (21%)</span>
        <span className="text-on-surface">{formatearPrecio(factura.impuesto)}</span>
      </div>
      <div className="flex items-center justify-between pt-space-xs border-t border-surface-variant/60">
        <span className="font-label-md text-label-md text-on-surface uppercase">Total</span>
        <span className="font-price-display text-[18px] text-primary">{formatearPrecio(factura.subtotal + factura.impuesto)}</span>
      </div>
    </div>
  )
}

export default DetalleFactura
