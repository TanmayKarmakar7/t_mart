import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate, useParams } from 'react-router-dom'
import {
    Package,
    ArrowLeft,
    Save,
    Image,
    IndianRupee,
    Tag,
    Boxes,
    FileText,
    LoaderCircle,
    AlertCircle,
    CheckCircle,
    Upload,
    X
} from 'lucide-react'

const EditProduct = () => {

    const { user } = useContext(AuthContext)
    const navigate = useNavigate()
    const { id } = useParams()

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        stock: ''
    })

    const [currentImage, setCurrentImage] = useState('')
    const [imageFile, setImageFile] = useState(null)
    const [preview, setPreview] = useState('')

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Fetch existing product
    useEffect(() => {

        const fetchProduct = async () => {
            try {
                setLoading(true)

                const res = await fetch((import.meta.env.VITE_API_URL || '') + `/api/products/${id}`)
                let data = await res.json()

                data = data.product

                if (res.ok) {
                    setFormData({
                        name: data.name || '',
                        description: data.description || '',
                        price: data.price ?? '',
                        category: data.category || '',
                        stock: data.stock ?? ''
                    })

                    setCurrentImage(data.image || '')
                    setPreview(data.image || '')
                } else {
                    setError(data.message || 'Failed to fetch product.')
                }

            } catch (error) {
                console.error(error)
                setError('Something went wrong while loading the product.')
            } finally {
                setLoading(false)
            }
        }

        fetchProduct()

    }, [id])

    // Handle text inputs
    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    // Handle image selection
    const handleImageChange = (e) => {
        const file = e.target.files?.[0]

        if (!file) return

        if (!file.type.startsWith('image/')) {
            setError('Please select a valid image file.')
            return
        }

        setError('')
        setImageFile(file)
        setPreview(URL.createObjectURL(file))
    }

    // Remove selected replacement image
    const removeSelectedImage = () => {
        setImageFile(null)
        setPreview(currentImage)
    }

    // Update product
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setSaving(true)
            setError('')
            setSuccess('')

            const payload = new FormData()

            Object.entries(formData).forEach(([key, value]) => {
                payload.append(key, value)
            })

            // Only send a file if a new image was selected
            if (imageFile) {
                payload.append('image', imageFile)
            }

            const res = await fetch((import.meta.env.VITE_API_URL || '') + `/api/products/${id}`, {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${user.token}`
                },
                body: payload
            })

            const data = await res.json()

            if (res.ok) {
                setSuccess('Product updated successfully!')

                setTimeout(() => {
                    navigate('/admin/products')
                }, 1000)

            } else {
                setError(data.message || 'Failed to update product.')
            }

        } catch (error) {
            console.error(error)
            setError('Something went wrong. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    const inputStyle = "w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-orange-500/50 transition"

    if (loading) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center text-white">
                <div className="flex flex-col items-center gap-3">
                    <LoaderCircle size={32} className="text-orange-500 animate-spin" />
                    <p className="text-sm text-gray-500">Loading product details...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#09090b] text-white px-4 sm:px-6 lg:px-8 py-8">

            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate('/admin/products')}
                        className="flex items-center gap-2 text-gray-500 hover:text-orange-400 text-sm mb-4 transition"
                    >
                        <ArrowLeft size={16} />
                        Back to Products
                    </button>

                    <div className="flex items-center gap-2 text-orange-500 text-sm font-medium mb-2">
                        <Package size={16} />
                        Product Management
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Edit Product
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Update your product information and inventory.
                    </p>
                </div>

                {/* Alerts */}
                {error && (
                    <div className="mb-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3 text-sm">
                        <AlertCircle size={18} />
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-5 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3 text-sm">
                        <CheckCircle size={18} />
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Product Information */}
                    <div className="lg:col-span-2 bg-[#111114] border border-white/[0.07] rounded-2xl p-5 sm:p-7">

                        <h2 className="text-lg font-semibold mb-6">
                            Product Information
                        </h2>

                        <div className="space-y-5">

                            <div>
                                <label className="text-sm text-gray-300 font-medium mb-2 block">
                                    Product Name
                                </label>

                                <div className="relative">
                                    <Package size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter product name"
                                        required
                                        className={`${inputStyle} pl-10`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-gray-300 font-medium mb-2 block">
                                    Description
                                </label>

                                <div className="relative">
                                    <FileText size={17} className="absolute left-3 top-4 text-gray-500" />
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Write product description..."
                                        rows={5}
                                        required
                                        className={`${inputStyle} pl-10 resize-none`}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                <div>
                                    <label className="text-sm text-gray-300 font-medium mb-2 block">
                                        Price (₹)
                                    </label>

                                    <div className="relative">
                                        <IndianRupee size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleChange}
                                            placeholder="0"
                                            min="0"
                                            required
                                            className={`${inputStyle} pl-10`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm text-gray-300 font-medium mb-2 block">
                                        Stock Quantity
                                    </label>

                                    <div className="relative">
                                        <Boxes size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="number"
                                            name="stock"
                                            value={formData.stock}
                                            onChange={handleChange}
                                            placeholder="0"
                                            min="0"
                                            required
                                            className={`${inputStyle} pl-10`}
                                        />
                                    </div>
                                </div>

                            </div>

                            <div>
                                <label className="text-sm text-gray-300 font-medium mb-2 block">
                                    Category
                                </label>

                                <div className="relative">
                                    <Tag size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        placeholder="Enter category"
                                        required
                                        className={`${inputStyle} pl-10`}
                                    />
                                </div>
                            </div>

                            {/* Image Upload */}
                            <div>
                                <label className="text-sm text-gray-300 font-medium mb-2 block">
                                    Product Image
                                </label>

                                <label className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 border-dashed border-white/10 bg-[#09090b] hover:border-orange-500/40 cursor-pointer transition">
                                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                                        <Upload size={22} />
                                    </div>

                                    <div className="text-center">
                                        <p className="text-sm font-medium text-gray-300">
                                            Click to upload a new image
                                        </p>
                                        <p className="text-xs text-gray-600 mt-1">
                                            PNG, JPG, JPEG or WEBP
                                        </p>
                                    </div>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>

                                <p className="text-xs text-gray-500 mt-2">
                                    Leave the image unchanged if you don't want to replace it.
                                </p>

                            </div>

                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col-reverse sm:flex-row gap-3 mt-8 pt-6 border-t border-white/[0.07]">

                            <button
                                type="button"
                                onClick={() => navigate('/admin/products')}
                                className="px-5 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/4 transition text-sm font-medium"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition disabled:opacity-60"
                            >
                                {saving ? (
                                    <>
                                        <LoaderCircle size={17} className="animate-spin" />
                                        Updating Product...
                                    </>
                                ) : (
                                    <>
                                        <Save size={17} />
                                        Save Changes
                                    </>
                                )}
                            </button>

                        </div>

                    </div>

                    {/* Image Preview */}
                    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5 h-fit">

                        <h2 className="text-lg font-semibold mb-5">
                            Image Preview
                        </h2>

                        <div className="relative bg-[#18181b] rounded-xl overflow-hidden border border-white/6">

                            <div className="h-56 flex items-center justify-center">
                                {preview ? (
                                    <img
                                        src={preview}
                                        alt={formData.name}
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <Image size={40} className="text-gray-600" />
                                )}
                            </div>

                            {imageFile && (
                                <button
                                    type="button"
                                    onClick={removeSelectedImage}
                                    className="absolute top-3 right-3 p-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
                                    title="Remove selected image"
                                >
                                    <X size={16} />
                                </button>
                            )}

                        </div>

                        <p className="text-xs text-gray-500 mt-4">
                            {imageFile
                                ? `New image: ${imageFile.name}`
                                : 'Currently saved product image.'}
                        </p>

                        <div className="mt-5 pt-5 border-t border-white/[0.07]">
                            <p className="text-sm text-gray-400">
                                Product
                            </p>
                            <p className="font-medium mt-1">
                                {formData.name || 'Product Name'}
                            </p>
                        </div>

                    </div>

                </form>

            </div>
        </div>
    )
}

export default EditProduct