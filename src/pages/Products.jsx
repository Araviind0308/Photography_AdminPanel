import { useMemo, useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { motion } from 'framer-motion'
import { Search, Plus, Edit, Trash2, Eye, Image as ImageIcon, Save, X, Upload } from 'lucide-react'
import { toast } from 'react-hot-toast'

function inr(v){ try { return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(v) } catch { return `₹${v.toLocaleString('en-IN')}` } }

const schema = yup.object({
  id: yup.string().optional(),
  title: yup.string().required('Title is required'),
  category: yup.string().required('Category is required'),
  price: yup.number().typeError('Price must be a number').min(0).required('Price is required'),
  discount: yup.number().typeError('Discount must be a number').min(0).max(90).default(0),
  stock: yup.number().typeError('Stock must be a number').min(0).required('Stock is required'),
  status: yup.string().oneOf(['Active','Draft']).required(),
  imageUrl: yup.string().url('Must be a valid URL').nullable().optional(),
  bullets: yup.array(yup.object({ value: yup.string().required('Bullet cannot be empty') })).max(8),
  description: yup.string().max(2000),
  variations: yup.array(yup.object({ color: yup.string().optional(), size: yup.string().optional(), pack: yup.string().optional() })).max(10)
})

const DEFAULTS = {
  title: '', category: '', price: 0, discount: 0, stock: 0, status: 'Draft', imageUrl: '', description: '', bullets: [{ value: '' }], variations: [{ color: '', size: '', pack: '' }]
}

function loadProducts(){
  try { const raw = localStorage.getItem('products'); return raw ? JSON.parse(raw) : [] } catch { return [] }
}
function saveProducts(list){ try { localStorage.setItem('products', JSON.stringify(list)) } catch {}
}

export default function Products(){
  const [query, setQuery] = useState('')
  const [items, setItems] = useState(()=>{
    const seeded = loadProducts()
    if (seeded.length) return seeded
    const initial = [
      { id: 'P-1001', title: 'Lava №2 – Iceland', price: 10000, discount: 0, status: 'Active', stock: 12, category: 'Iceland', imageUrl: 'https://images.unsplash.com/photo-1549887534-1541e9323c5e?q=80&w=800&auto=format&fit=crop', bullets: [{value:'Premium matte paper'}], description: 'Volcanic lava textures from Iceland.', variations: [{ color:'Black', size:'A3', pack:'Single' }] },
      { id: 'P-1002', title: 'Basalt №3 – Iceland', price: 12000, discount: 10, status: 'Active', stock: 7, category: 'Iceland', imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop', bullets: [{value:'Archival quality'}], description: 'Basalt columns from Stuðlagil canyon.', variations: [{ color:'Gray', size:'A2', pack:'Single' }] }
    ]
    saveProducts(initial)
    return initial
  })
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState('')
  const [preview, setPreview] = useState('')

  const filtered = useMemo(() => items.filter(p => [p.title,p.id,p.category].some(v => v.toLowerCase().includes(query.toLowerCase()))), [items, query])

  const { register, handleSubmit, reset, control, setValue, formState: { errors } } = useForm({ resolver: yupResolver(schema), defaultValues: DEFAULTS })
  const { fields: bulletFields, append: appendBullet, remove: removeBullet } = useFieldArray({ name: 'bullets', control })
  const { fields: variantFields, append: appendVar, remove: removeVar } = useFieldArray({ name: 'variations', control })

  const startCreate = () => {
    setEditingId('')
    reset(DEFAULTS)
    setPreview('')
    setOpen(true)
  }

  const startEdit = (p) => {
    setEditingId(p.id)
    reset({
      id: p.id,
      title: p.title,
      category: p.category,
      price: p.price,
      discount: p.discount || 0,
      stock: p.stock,
      status: p.status,
      imageUrl: p.imageUrl || '',
      description: p.description || '',
      bullets: p.bullets?.length ? p.bullets : [{ value: '' }],
      variations: p.variations?.length ? p.variations : [{ color:'', size:'', pack:'' }]
    })
    setPreview(p.imageUrl || '')
    setOpen(true)
  }

  const onSubmit = (data) => {
    const id = editingId || `P-${Math.floor(Math.random()*9000)+1000}`
    const next = { ...data, id }
    if (preview && !next.imageUrl) next.imageUrl = preview
    setItems(prev => {
      const exists = prev.findIndex(x => x.id === id)
      if (exists >= 0) {
        const copy = [...prev]; copy[exists] = next; saveProducts(copy); return copy
      }
      const list = [next, ...prev]; saveProducts(list); return list
    })
    toast.success(editingId ? 'Product updated' : 'Product created')
    setOpen(false)
  }

  const handleDelete = (id) => {
    setItems(prev => { const list = prev.filter(p => p.id !== id); saveProducts(list); return list })
    toast.success('Product deleted')
  }

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setPreview(String(reader.result))
      setValue('imageUrl','')
    }
    reader.readAsDataURL(file)
  }

  const effectivePrice = (p) => p.discount ? Math.max(0, Math.round(p.price * (1 - p.discount/100))) : p.price

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Products</h1>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by title, id, category" className="pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800" />
          </div>
          <button onClick={startCreate} className="px-3 py-2 rounded bg-gray-900 text-white dark:bg-white dark:text-black text-sm inline-flex items-center gap-2"><Plus size={16}/> Add Product</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((p, i) => (
          <motion.div key={p.id} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:i*0.03}} className="rounded-xl border border-gray-200 dark:border-neutral-800 overflow-hidden bg-white dark:bg-neutral-900">
            <div className="h-44 w-full bg-neutral-800 flex items-center justify-center overflow-hidden">
              {p.imageUrl ? <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover"/> : <ImageIcon className="text-gray-400" size={40}/>}  
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-500">{p.id}</p>
                  <h3 className="font-semibold">{p.title}</h3>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-neutral-800">{p.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold">{inr(effectivePrice(p))}</span>
                  {p.discount ? <span className="text-xs line-through text-gray-500">{inr(p.price)}</span> : null}
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${p.status==='Active'?'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'}`}>{p.status}</span>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Stock: {p.stock}</div>
              {p.bullets?.length ? (
                <ul className="list-disc pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                  {p.bullets.slice(0,3).map((b,idx)=>(<li key={idx}>{b.value}</li>))}
                </ul>
              ) : null}
              <div className="flex items-center justify-end gap-2">
                <button className="px-2 py-1 rounded bg-gray-100 dark:bg-neutral-800" onClick={()=>toast.success('Preview opened')}><Eye size={14}/></button>
                <button className="px-2 py-1 rounded bg-gray-100 dark:bg-neutral-800" onClick={()=>startEdit(p)}><Edit size={14}/></button>
                <button className="px-2 py-1 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200" onClick={()=>handleDelete(p.id)}><Trash2 size={14}/></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="w-full max-w-3xl rounded-xl bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-neutral-800">
              <h3 className="font-semibold text-lg">{editingId ? 'Edit Product' : 'Add Product'}</h3>
              <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-neutral-800" onClick={()=>setOpen(false)}><X size={16}/></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="p-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input {...register('title')} className="w-full rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" placeholder="Fine Art Print" />
                    {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <input {...register('category')} className="w-full rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" placeholder="Iceland" />
                    {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Price (INR)</label>
                    <input {...register('price')} type="number" className="w-full rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" />
                    {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Discount %</label>
                    <input {...register('discount')} type="number" className="w-full rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" />
                    {errors.discount && <p className="text-xs text-red-500 mt-1">{errors.discount.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Stock</label>
                    <input {...register('stock')} type="number" className="w-full rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" />
                    {errors.stock && <p className="text-xs text-red-500 mt-1">{errors.stock.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Status</label>
                    <select {...register('status')} className="w-full rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800">
                      <option>Active</option>
                      <option>Draft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea {...register('description')} rows={4} className="w-full rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" placeholder="Detailed description" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium">Bullet Points</label>
                    <button type="button" onClick={()=>appendBullet({value:''})} className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-neutral-800">Add</button>
                  </div>
                  <div className="space-y-2">
                    {bulletFields.map((f,idx)=> (
                      <div key={f.id} className="flex items-center gap-2">
                        <input {...register(`bullets.${idx}.value`)} className="flex-1 rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" placeholder={`Bullet ${idx+1}`} />
                        <button type="button" onClick={()=>removeBullet(idx)} className="px-2 py-2 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200"><Trash2 size={14}/></button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium">Variations</label>
                    <button type="button" onClick={()=>appendVar({color:'',size:'',pack:''})} className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-neutral-800">Add</button>
                  </div>
                  <div className="space-y-2">
                    {variantFields.map((f,idx)=> (
                      <div key={f.id} className="grid grid-cols-3 gap-2">
                        <input {...register(`variations.${idx}.color`)} className="rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" placeholder="Color" />
                        <input {...register(`variations.${idx}.size`)} className="rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" placeholder="Size" />
                        <div className="flex gap-2">
                          <input {...register(`variations.${idx}.pack`)} className="flex-1 rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" placeholder="Pack" />
                          <button type="button" onClick={()=>removeVar(idx)} className="px-2 py-2 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200"><Trash2 size={14}/></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Image URL</label>
                  <input {...register('imageUrl')} className="w-full rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-800" placeholder="https://..." onChange={(e)=>{ if(e.target.value) setPreview('') }} />
                  <p className="text-xs text-gray-500 mt-1">Or upload below</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Upload Image</label>
                  <label className="flex items-center justify-center gap-2 w-full border border-dashed border-gray-300 dark:border-neutral-700 rounded-lg py-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-800">
                    <Upload size={18}/> <span className="text-sm">Choose file</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
                  </label>
                </div>
                <div className="border border-gray-200 dark:border-neutral-800 rounded-lg overflow-hidden">
                  <div className="h-40 bg-neutral-800 flex items-center justify-center">
                    {(preview || (/* eslint-disable */false)) ? (
                      <img src={preview || ''} alt="Preview" className="h-full w-full object-cover" />
                    ) : (
                      <ImageIcon className="text-gray-400" size={40}/>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 px-4 py-2 rounded-lg bg-gray-900 text-white dark:bg-white dark:text-black text-sm inline-flex items-center gap-2"><Save size={16}/> Save</button>
                  <button type="button" onClick={()=>setOpen(false)} className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-neutral-800 text-sm inline-flex items-center gap-2"><X size={16}/> Cancel</button>
                </div>
                {Object.values(errors).length ? (<p className="text-xs text-red-500">Please fix validation errors above.</p>) : null}
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}





