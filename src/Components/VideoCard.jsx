import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import { motion } from "framer-motion";
import { deleteVideo, saveHistory } from "../service/allAPI";

function VideoCard({ displayData, setDeleteVideoRespone, insideCategory }) {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);

  const handleShow = async () => {
    const formatedDate = new Date().toLocaleString();

    try {
      await saveHistory({
        caption: displayData.caption,
        youTubeUrl: displayData.youTubeUrl,
        formatedDate,
      });
    } catch (error) {
      console.log(error);
    }

    setShow(true);
  };

  const handleRemoveVideo = async (videoId) => {
    try {
      const result = await deleteVideo(videoId);
      setDeleteVideoRespone(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      {/* NEW HORIZONTAL CARD STYLE */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className="mb-3"
      >
        <Card
          className="border-0 text-white overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(10px)",
            borderRadius: "16px",
            display: "flex",
            flexDirection: "row",
            height: "120px",
            cursor: "pointer",
          }}
        >
          {/* THUMBNAIL */}
          <div
            onClick={handleShow}
            style={{
              width: "40%",
              position: "relative",
            }}
          >
            <img
              src={displayData?.imageUrl}
              alt="video"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />

            {/* play overlay */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                fontSize: "22px",
                color: "#fff",
              }}
            >
              ▶
            </div>
          </div>

          {/* CONTENT */}
          <div
            className="d-flex flex-column justify-content-between p-2"
            style={{ width: "60%" }}
          >
            <div>
              <h6 className="mb-1 text-truncate">
                {displayData?.caption}
              </h6>
              <small className="text-white-50">
                Click to play video
              </small>
            </div>

            {/* ACTIONS */}
            <div className="d-flex justify-content-end gap-2">
              {!insideCategory && (
                <button
                  onClick={() => handleRemoveVideo(displayData?.id)}
                  className="btn btn-sm text-danger"
                >
                  🗑
                </button>
              )}

              <button
                onClick={handleShow}
                className="btn btn-sm text-info"
              >
                ▶
              </button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* MODAL */}
      <Modal show={show} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{displayData?.caption}</Modal.Title>
        </Modal.Header>

        <Modal.Body className="p-0">
          <div className="ratio ratio-16x9">
            <iframe
              src={`${displayData.youTubeUrl}?autoplay=1`}
              title="video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default VideoCard;