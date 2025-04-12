import { v2 as cloudinary } from "cloudinary";
import multer, { memoryStorage } from "multer";

cloudinary.config({
  cloud_name: "",
  api_key: "",
  api_secret: "",
});

const storage = new memoryStorage();

async function imageUploadUtil(file) {
  const result = await cloudinary.uploader.upload(file, {
    resource_type: "auto",
  });

  return result;
}

const upload = multer({ storage });

export default { upload, imageUploadUtil };
