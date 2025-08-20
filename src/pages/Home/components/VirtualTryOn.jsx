import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import * as faceapi from "face-api.js";
import "./VirtualTryOn.css";

export default function VirtualTryOn({ glasses, onClose }) {
  const webcamRef = useRef(null);
  const [eyePos, setEyePos] = useState(null);

  useEffect(() => {
    // load model khi mở app
    const loadModels = async () => {
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      await faceapi.nets.faceLandmark68TinyNet.loadFromUri("/models");
    };
    loadModels();
  }, []);

  useEffect(() => {
    const detectFace = async () => {
      if (webcamRef.current) {
        const video = webcamRef.current.video;
        if (video && video.readyState === 4) {
          const detections = await faceapi
            .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks(true);

          if (detections) {
            const leftEye = detections.landmarks.getLeftEye();
            const rightEye = detections.landmarks.getRightEye();

            // Tính trung điểm mắt
            const eyeCenterX = (leftEye[0].x + rightEye[3].x) / 2;
            const eyeCenterY = (leftEye[0].y + rightEye[3].y) / 2;

            // Tính độ rộng giữa 2 mắt để scale kính
            const eyeWidth = rightEye[3].x - leftEye[0].x;

            setEyePos({ x: eyeCenterX, y: eyeCenterY, width: eyeWidth });
          }
        }
      }
    };

    const interval = setInterval(detectFace, 200); // detect mỗi 200ms
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="tryon-container">
      <button className="close-btn" onClick={onClose}>
        ✖
      </button>
      <Webcam ref={webcamRef} className="webcam" />

      {eyePos && (
        <img
          src={glasses.imageFront}
          alt="virtual glasses"
          className="glasses-overlay"
          style={{
            position: "absolute",
            top: eyePos.y,
            left: eyePos.x,
            width: eyePos.width * 2, // scale kính to gấp đôi khoảng cách 2 mắt
            transform: "translate(-50%, -50%)",
          }}
        />
      )}
    </div>
  );
}
