import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ImagePlus,
  Package,
  Upload,
  X,
  Plus,
  Loader2
} from 'lucide-react'

const AddProduct = () => {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: ''
  })

  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image.')
      e.target.value = ''
      return
    }

    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const removeImage = () => {
    setImageFile(null)
    setPreview('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!imageFile) {
      alert('Please select a product image.')
      return
    }

    try {
      setLoading(true)

      const payload = new FormData()

      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value)
      })

      payload.append('image', imageFile)

      const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/products', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${user.token}`
        },
        body: payload
      })
      
      let data = await res.json()
      data = data.product

      if (!res.ok) {
        throw new Error(data.message || 'Failed to add product')
      }

      alert('Product added successfully!')
      navigate('/admin/products')

    } catch (error) {
      console.error('Add product error:', error)
      alert(error.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-[#18181b] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/10'

  const labelClass = 'mb-2 block text-sm font-medium text-gray-300'

  return (
    <div className="min-h-screen bg-[#09090b] px-4 py-8 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin/products')}
            className="mb-5 flex items-center gap-2 text-sm text-gray-400 transition hover:text-orange-400"
          >
            <ArrowLeft size={17} />
            Back to Products
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">
              <Package size={23} className="text-orange-500" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Add New Product
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Add a new product to your T-Mart store.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 lg:grid-cols-3">

            {/* Product Information */}
            <div className="space-y-6 lg:col-span-2">

              <div className="rounded-2xl border border-white/[0.07] bg-[#111114] p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-lg font-semibold">Product Information</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Enter the basic details of your product.
                  </p>
                </div>

                <div className="space-y-5">

                  {/* Product Name */}
                  <div>
                    <label className={labelClass}>Product Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter product name"
                      className={inputClass}
                      required
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className={labelClass}>Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Write a short product description..."
                      rows="5"
                      className={`${inputClass} resize-none`}
                      required
                    />
                  </div>

                  {/* Category and Price */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Category</label>
                      <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="e.g. Electronics"
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Price (₹)</label>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="Enter price"
                        min="0"
                        step="0.01"
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>

                  {/* Stock */}
                  <div>
                    <label className={labelClass}>Available Stock</label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleChange}
                      placeholder="Enter available quantity"
                      min="0"
                      className={inputClass}
                      required
                    />
                  </div>

                </div>
              </div>

              {/* Image Upload */}
              <div className="rounded-2xl border border-white/[0.07] bg-[#111114] p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-lg font-semibold">Product Image</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Upload an image for your product.
                  </p>
                </div>

                {preview ? (
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#18181b] p-3">
                    <img
                      src={preview}
                      alt="Product preview"
                      className="h-64 w-full rounded-lg object-contain"
                    />

                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/80 text-white transition hover:bg-red-500"
                    >
                      <X size={17} />
                    </button>

                    <p className="mt-3 truncate text-xs text-gray-400">
                      {imageFile?.name}
                    </p>
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/10 bg-[#18181b] px-5 py-12 text-center transition hover:border-orange-500/40 hover:bg-orange-500/3">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10">
                      <ImagePlus size={27} className="text-orange-500" />
                    </div>

                    <p className="text-sm font-medium text-white">
                      Click to upload product image
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      PNG, JPG, WEBP or other image formats
                    </p>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">

              <div className="rounded-2xl border border-white/[0.07] bg-[#111114] p-5">
                <h2 className="mb-4 font-semibold">Product Summary</h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-gray-500">Product</span>
                    <span className="max-w-37.5 truncate text-right text-gray-300">
                      {formData.name || 'Not entered'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-gray-500">Category</span>
                    <span className="text-gray-300">
                      {formData.category || 'Not selected'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-gray-500">Price</span>
                    <span className="font-semibold text-orange-400">
                      {formData.price
                        ? `₹${Number(formData.price).toLocaleString('en-IN')}`
                        : '₹0'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-gray-500">Stock</span>
                    <span className="text-gray-300">
                      {formData.stock || '0'} units
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-gray-500">Image</span>
                    <span className={imageFile ? 'text-green-400' : 'text-gray-500'}>
                      {imageFile ? 'Uploaded' : 'Not selected'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-orange-500/20 bg-orange-500/5 p-5">
                <div className="flex items-center gap-2 text-orange-400">
                  <Upload size={17} />
                  <h3 className="text-sm font-semibold">Ready to publish?</h3>
                </div>

                <p className="mt-2 text-xs leading-6 text-gray-400">
                  Make sure all product information is correct before adding it to your store.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Adding Product...
                    </>
                  ) : (
                    <>
                      <Plus size={17} />
                      Add Product
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/admin/products')}
                  className="mt-3 w-full rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-gray-400 transition hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>
              </div>

            </div>
          </div>
        </form>

      </div>
    </div>
  )
}

export default AddProduct