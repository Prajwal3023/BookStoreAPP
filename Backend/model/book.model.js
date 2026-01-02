import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: String,
    image: String,
    title: String,
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);
export default Book;