import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    status: { type: Boolean, required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: null },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subcategory',
      required: true,
    },

    price: { type: Number, required: true },
    warrantyStartDate: { type: Date, required: true },
    warrantyEndDate: { type: Date, required: true },
    amp: { type: Number, required: true },

    productCode: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
