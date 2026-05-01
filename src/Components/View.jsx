import React, { useEffect, useState } from "react";
import VideoCard from "./VideoCard";
import { Col, Row } from "react-bootstrap";
import {
  addVideo,
  getAllVideos,
  getSingleCategory,
  updateCategory,
} from "../service/allAPI";
import { motion } from "framer-motion";

function View({
  addVideoResponse,
  deleteCategoryResponse,
  setDeleteVideoViewResponse,
}) {
  const [allVideos, setAllVideos] = useState([]);
  const [deleteVideoResponse, setDeleteVideoRespone] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    getVideos();
  }, [addVideoResponse, deleteVideoResponse, deleteCategoryResponse]);

  const getVideos = async () => {
    try {
      const result = await getAllVideos();
      setAllVideos(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  const dragOverView = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const dragLeave = () => {
    setIsDragging(false);
  };

  const dropCategoryVideo = async (e) => {
    e.preventDefault();
    setIsDragging(false);

    const { videoDetails, categoryId } = JSON.parse(
      e.dataTransfer.getData("dataShare")
    );

    try {
      const { data } = await getSingleCategory(categoryId);

      const updatedCategoryVideoList = data.allVideos.filter(
        (item) => item.id !== videoDetails.id
      );

      const { id, categoryName } = data;

      const categoryResult = await updateCategory(id, {
        id,
        categoryName,
        allVideos: updatedCategoryVideoList,
      });

      setDeleteVideoViewResponse(categoryResult.data);

      await addVideo(videoDetails);
      getVideos();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="px-3 py-4">
      {/* Title */}
      <motion.h3
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-white mb-4 fw-bold"
      >
        🎬 All Videos Dashboard
      </motion.h3>

      {/* Drop Zone */}
      <motion.div
        onDrop={dropCategoryVideo}
        onDragOver={dragOverView}
        onDragLeave={dragLeave}
        animate={{
          scale: isDragging ? 1.02 : 1,
          boxShadow: isDragging
            ? "0px 0px 25px rgba(0, 255, 200, 0.4)"
            : "0px 0px 0px rgba(0,0,0,0)",
        }}
        transition={{ type: "spring", stiffness: 200 }}
        className="rounded-4 p-4 border border-light border-opacity-25"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Empty State */}
        {allVideos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-danger fs-4 fw-bold py-5"
          >
            🎥 No Videos Found
          </motion.div>
        ) : (
          <Row>
            {allVideos.map((video, index) => (
              <Col key={video?.id} lg={4} md={6} sm={12} className="mt-4">
                <motion.div
                  initial={{ opacity: 0, y: 40, rotateX: 20 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                  }}
                  whileHover={{
                    scale: 1.05,
                    rotateY: 5,
                    rotateX: -5,
                    boxShadow: "0px 15px 30px rgba(0,0,0,0.4)",
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <VideoCard
                    setDeleteVideoRespone={setDeleteVideoRespone}
                    displayData={video}
                  />
                </motion.div>
              </Col>
            ))}
          </Row>
        )}
      </motion.div>

      {/* Drag hint */}
      {isDragging && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-info mt-3"
        >
          📥 Drop video here to move category
        </motion.div>
      )}
    </div>
  );
}

export default View;