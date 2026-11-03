export type Product = {
  id: string; name: string; category: string; brand: string; sku: string;
  pack: string; price: number; compareAt?: number; description: string;
  image: string; badge?: string; moq: number; inStock: boolean;
  specs: Record<string, string>;
}

export const categories = [
  { id: 'all', name: 'All products', short: 'Shop everything', icon: '✦' },
  { id: 'capes', name: 'Cutting capes', short: 'Disposable & reusable', icon: '◈' },
  { id: 'neck-strips', name: 'Neck strips', short: 'Soft & hygienic', icon: '▤' },
  { id: 'razors', name: 'Razor cartridges', short: 'Single-use essentials', icon: '⌁' },
  { id: 'foils', name: 'Hair foils', short: 'Colouring essentials', icon: '▧' },
  { id: 'developer', name: 'Developer peroxide', short: 'Professional use', icon: '◉' },
]

export const products: Product[] = [
  { id:'cape-001', name:'Professional Disposable Cutting Cape', category:'capes', brand:'SalonSupply Select', sku:'SS-CAP-001', pack:'Pack of 50', price:499, compareAt:599, description:'Lightweight disposable cutting capes for busy salon and barber stations.', image:'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85', badge:'Popular', moq:1, inStock:true, specs:{'Pack size':'50 pieces','Material':'Disposable non-woven material','Use':'Single use','Colour':'White'} },
  { id:'cape-002', name:'Water-Resistant Salon Cape', category:'capes', brand:'SalonSupply Select', sku:'SS-CAP-002', pack:'Pack of 10', price:349, description:'Water-resistant cape option for everyday cutting and styling services.', image:'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85', moq:1, inStock:true, specs:{'Pack size':'10 pieces','Material':'Confirm with supplier','Use':'Reusable / care as labelled'} },
  { id:'neck-001', name:'Soft Disposable Neck Strips', category:'neck-strips', brand:'ProBarber', sku:'SS-NEC-001', pack:'Pack of 100', price:129, compareAt:159, description:'Soft, stretchable neck strips designed to create a hygienic barrier between cape and skin.', image:'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85', badge:'Best value', moq:2, inStock:true, specs:{'Pack size':'100 strips','Material':'Supplier confirmation required','Colour':'White'} },
  { id:'razor-001', name:'Single-Use Razor Cartridge Set', category:'razors', brand:'ProBarber', sku:'SS-RAZ-001', pack:'Pack of 10', price:249, description:'Single-use cartridge set. Confirm handle and model compatibility before ordering.', image:'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=900&q=85', moq:1, inStock:true, specs:{'Pack size':'10 cartridges','Compatibility':'Must be confirmed against exact model','Use':'Single use'} },
  { id:'foil-001', name:'Professional Hair Colouring Foil Roll', category:'foils', brand:'ColourCraft', sku:'SS-FOI-001', pack:'1 roll', price:399, description:'Salon foil roll for highlighting and professional colour services.', image:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85', badge:'Salon essential', moq:1, inStock:true, specs:{'Format':'Roll','Width':'Confirm with supplier','Length':'Confirm with supplier','Gauge':'Not yet verified'} },
  { id:'foil-002', name:'Pre-Cut Highlighting Foil Sheets', category:'foils', brand:'ColourCraft', sku:'SS-FOI-002', pack:'Pack of 500', price:549, description:'Pre-cut foil sheets to help speed up highlighting and colouring workflows.', image:'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85', moq:1, inStock:true, specs:{'Pack size':'500 sheets','Material':'Aluminium foil','Dimensions':'Confirm with supplier'} },
  { id:'dev-001', name:'30 Volume Cream Developer', category:'developer', brand:'Professional brand to be confirmed', sku:'SS-DEV-030', pack:'Bottle size to be confirmed', price:0, description:'Restricted listing placeholder. Product cannot be purchased until manufacturer, exact formulation, label, SDS, batch, expiry, storage and transport checks are approved.', image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85', badge:'Compliance review', moq:1, inStock:false, specs:{'Strength':'30 volume (manufacturer claim to verify)','SDS':'Required before listing','Batch / expiry':'Required','Sale status':'Disabled pending compliance review'} },
]
