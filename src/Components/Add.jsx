import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { addVideo } from "../service/allAPI";

function Add({ setAddVideoResponse }) {
  const [videoDetails, setVideoDetails] = useState({
    caption: "",
    imageUrl: "",
    youTubeUrl: "",
  });

  const [show, setShow] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // convert youtube link → embed
  const getEmbedUrl = (link) => {
    if (link.includes("v=")) {
      const videoId = link.split("v=")[1].slice(0, 11);

      const embed = `https://www.youtube.com/embed/${videoId}`;
      setVideoDetails({ ...videoDetails, youTubeUrl: embed });
      setPreviewUrl(embed);
    } else {
      setVideoDetails({ ...videoDetails, youTubeUrl: "" });
      setPreviewUrl("");
    }
  };

  const handleUpload = async () => {
    const { caption, imageUrl, youTubeUrl } = videoDetails;

    if (!caption || !imageUrl || !youTubeUrl) {
      toast.warning("Please fill all fields");
      return;
    }

    try {
      const result = await addVideo(videoDetails);
      setAddVideoResponse(result.data);

      if (result.status >= 200 && result.status < 300) {
        toast.success("Video added successfully 🎬");
        setVideoDetails({ caption: "", imageUrl: "", youTubeUrl: "" });
        setPreviewUrl("");
        handleClose();
      }
    } catch (err) {
      console.log(err);
      toast.error("Upload failed");
    }
  };

  return (
    <>
      {/* TRIGGER */}
      <div className="d-flex align-items-center gap-2">
        <h5 className="text-white m-0">Upload Video</h5>

        <button
          onClick={handleShow}
          className="btn btn-dark rounded-circle"
        >
          +
        </button>
      </div>

      {/* MODAL */}
      <Modal
        show={show}
        onHide={handleClose}
        centered
        backdrop="static"
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>🎬 Upload Studio</Modal.Title>
        </Modal.Header>

        <Modal.Body>

          <div className="row g-3">

            {/* FORM SIDE */}
            <div className="col-12 col-md-6">

              <FloatingLabel label="Video Caption" className="mb-3">
                <Form.Control
                  value={videoDetails.caption}
                  onChange={(e) =>
                    setVideoDetails({
                      ...videoDetails,
                      caption: e.target.value,
                    })
                  }
                  type="text"
                />
              </FloatingLabel>

              <FloatingLabel label="Image URL" className="mb-3">
                <Form.Control
                  value={videoDetails.imageUrl}
                  onChange={(e) =>
                    setVideoDetails({
                      ...videoDetails,
                      imageUrl: e.target.value,
                    })
                  }
                  type="text"
                />
              </FloatingLabel>

              <FloatingLabel label="YouTube URL">
                <Form.Control
                  onChange={(e) => getEmbedUrl(e.target.value)}
                  type="text"
                />
              </FloatingLabel>

              {/* STATUS */}
              {previewUrl === "" && videoDetails.youTubeUrl === "" && (
                <small className="text-danger d-block mt-2">
                  ⚠ Paste a valid YouTube link
                </small>
              )}

            </div>

            {/* PREVIEW SIDE (NEW FEATURE) */}
            <div className="col-12 col-md-6">

              {previewUrl ? (
                <div className="ratio ratio-16x9 rounded overflow-hidden">
                  <iframe
                    src={previewUrl}
                    title="preview"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div
                  className="d-flex align-items-center justify-content-center text-white-50"
                  style={{
                    height: "100%",
                    minHeight: "200px",
                    border: "1px dashed gray",
                    borderRadius: "10px",
                  }}
                >
                  🎥 Preview will appear here
                </div>
              )}

            </div>
          </div>

        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>

          <Button variant="info" onClick={handleUpload}>
            Upload 🚀
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default Add;