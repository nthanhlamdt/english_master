import mongoose, { Schema, model, Document } from 'mongoose'
import mongoosePaginate from 'mongoose-paginate-v2'

export interface ISpeaking extends Document {
  _id: mongoose.Types.ObjectId
  title: string
  description?: string
  videoUrl: Schema.Types.ObjectId
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  orderIndex: number
  isActive: boolean
  isVipRequired: boolean
  createdBy: Schema.Types.ObjectId
  updatedBy?: Schema.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

// Interface for pagination result
export interface ISpeakingPaginateResult {
  speakings: ISpeaking[]
  totalDocs: number
  limit: number
  page?: number
  pages: number
  hasNext: boolean
  hasPrev: boolean
  next?: number
  prev?: number
  pagingCounter: number
  meta?: any
}

export interface ISpeakingModel extends mongoose.Model<ISpeaking> {
  paginate(query?: any, options?: any): Promise<ISpeakingPaginateResult>
}

const speakingSchema = new Schema<ISpeaking>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    videoUrl: {
      type: Schema.Types.ObjectId,
      ref: 'Media',
      required: [true, 'Video URL is required'],
    },
    level: {
      type: String,
      enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
      default: 'A1',
    },
    orderIndex: { type: Number, index: true, unique: true },
    isActive: {
      type: Boolean,
      default: false,
    },
    isVipRequired: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Người tạo là bắt buộc'],
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  },
)

// Thêm indexes cho search và sort
speakingSchema.index({ title: 'text', description: 'text' }) // Text search
speakingSchema.index({ isActive: 1 })
speakingSchema.index({ createdBy: 1 })
speakingSchema.index({ createdAt: -1 })
speakingSchema.index({ orderIndex: 1 })

speakingSchema.pre('validate', async function (this: ISpeaking, next) {
  if (!this.orderIndex) {
    const last = await Speaking.findOne().sort({ orderIndex: -1 }).select('orderIndex')
    this.orderIndex = last?.orderIndex ? last.orderIndex + 1 : 1
  }
  next()
})

speakingSchema.pre('insertMany', async function (next, docs: ISpeaking[]) {
  if (!Array.isArray(docs) || docs.length === 0) return next()
  const start = await Speaking.countDocuments()
  for (let i = 0; i < docs.length; i++) {
    if (!(docs[i] as any).orderIndex) (docs[i] as any).orderIndex = start + i + 1
  }
  next()
})

// Middleware để cập nhật lại thứ tự sau khi xóa
speakingSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    // Giảm orderIndex của các writing có orderIndex > writing bị xóa
    await Speaking.updateMany({ orderIndex: { $gt: doc.orderIndex } }, { $inc: { orderIndex: -1 } })
  }
})

// Plugin mongoose-paginate-v2
speakingSchema.plugin(mongoosePaginate)

export const Speaking = model<ISpeaking, ISpeakingModel>('Speaking', speakingSchema)
