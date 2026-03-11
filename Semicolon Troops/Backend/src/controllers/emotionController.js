import axios from "axios";
import FormData from "form-data";

export const detectEmotion = async (req, res) => {
  try {
    const formData = new FormData();
    formData.append("image", req.file.buffer, "image.jpg");

    const response = await axios.post(
      "http://localhost:5000/detect-emotion",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Emotion detection failed" });
  }
};