import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Document name is required'], trim: true, minlength: 2, maxlength: 100 },
  category: { type: String, required: true, enum: ['Identity', 'Education', 'Vehicle', 'Insurance', 'Other'] },
  documentNumber: { type: String, trim: true, maxlength: 80, default: '' },
  issueDate: { type: Date, required: true },
  expiryDate: { type: Date, required: true },
  notes: { type: String, trim: true, maxlength: 500, default: '' }
}, { timestamps: true });

documentSchema.pre('validate', function(next) {
  if (this.issueDate && this.expiryDate && this.expiryDate < this.issueDate) {
    this.invalidate('expiryDate', 'Expiry date cannot be earlier than issue date');
  }
  next();
});

export default mongoose.model('Document', documentSchema);
