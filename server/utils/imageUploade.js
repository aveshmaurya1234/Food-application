import cloudinary from "./cloudinary.js";

const uploadImageOncloudinary = async (file) => {
  if (!file || !file.buffer || !file.mimetype) {
    throw new Error("Invalid file object passed to uploadImageOncloudinary");
  }

  const base64Image = Buffer.from(file.buffer).toString("base64");
  const dataURI = `data:${file.mimetype};base64,${base64Image}`;

  const uploadResponse = await cloudinary.uploader.upload(dataURI);

  return uploadResponse.secure_url;
};

export default uploadImageOncloudinary;
