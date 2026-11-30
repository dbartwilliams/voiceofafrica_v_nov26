import mongoose, { Schema, model } from "mongoose";

const commentSchema = new Schema(
  {
    content: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    blog: {
      type: Schema.Types.ObjectId,
      ref: "Blog",
      required: true,
    },
    parentId: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },    // Required to include virtuals in JSON
    toObject: { virtuals: true }   // Required to include virtuals in objects
  }
);

// Virtual populate for replies
commentSchema.virtual('replies', {
  ref: 'Comment',        // Reference to Comment model
  localField: '_id',     // Field in this document (parent comment ID)
  foreignField: 'parentId', // Field in the referenced document (child's parentId)
  options: { sort: { createdAt: 1 } } // Sort replies oldest first
});

const Comment = model("Comment", commentSchema);
export default Comment;

