import React, { useEffect, useState } from "react";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  addCategory,
  deleteCategory,
  deleteVideo,
  getAllCategory,
  getSingleVideo,
  updateCategory,
} from "../service/allAPI";
import VideoCard from "./VideoCard";
import { motion, AnimatePresence } from "framer-motion";

function Category({ setDeleteCategoryResponse, deleteVideoViewResponse }) {
  const [show, setShow] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [allCategory, setAllCategory] = useState([]);
  const [dragging, setDragging] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    getCategory();
  }, [deleteVideoViewResponse]);

  const getCategory = async () => {
    try {
      const result = await getAllCategory();
      setAllCategory(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddCategory = async () => {
    if (!categoryName) {
      toast.warning("Enter the category name");
      return;
    }

    try {
      await addCategory({ categoryName, allVideos: [] });
      setCategoryName("");
      handleClose();
      getCategory();
      toast.success("Category added!");
    } catch (error) {
      console.log(error);
    }
  };

  const deleCategory = async (categoryId) => {
    try {
      await deleteCategory(categoryId);
      getCategory();
    } catch (err) {
      console.log(err);
    }
  };

  const videoDropped = async (e, categoryId) => {
    setDragging(false);

    const videoId = e.dataTransfer.getData("videoId");

    try {
      const { data } = await getSingleVideo(videoId);

      const selectedCategory = allCategory.find(
        (item) => item.id === categoryId
      );

      selectedCategory.allVideos.push(data);

      await updateCategory(categoryId, selectedCategory);

      await deleteVideo(videoId);

      setDeleteCategoryResponse(data);
      getCategory();

      toast.success("Video moved successfully!");
    } catch (err) {
      console.log(err);
    }
  };

  const dragOverCategory = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const dragLeave = () => setDragging(false);

  const dragStarted = (e, videoDetails, categoryId) => {
    const dataShare = { videoDetails, categoryId };
    e.dataTransfer.setData("dataShare", JSON.stringify(dataShare));
  };

  return (
    <div className="px-3 py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-white fw-bold"
        >
          📂 Categories
        </motion.h3>

        <button
          onClick={handleShow}
          className="btn btn-dark fs-5 rounded-circle fw-bold"
        >
          +
        </button>
      </div>

      {/* Categories */}
      <div className="container-fluid">
        {allCategory.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-danger fs-3 fw-bold text-center"
          >
            No categories yet 🚫
          </motion.div>
        ) : (
          <AnimatePresence>
            {allCategory.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: index * 0.05 }}
                onDragOver={dragOverCategory}
                onDragLeave={dragLeave}
                onDrop={(e) => videoDropped(e, category.id)}
                className="mb-4 p-3 rounded-4 border border-light border-opacity-25"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                  backdropFilter: "blur(12px)",
                  transform: dragging ? "scale(1.02)" : "scale(1)",
                  transition: "0.3s",
                }}
              >
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="text-white fw-bold">
                    📁 {category.categoryName}
                  </h5>

                  <button
                    onClick={() => deleCategory(category.id)}
                    className="btn text-white"
                  >
                    🗑
                  </button>
                </div>

                {/* Videos */}
                <div className="row mt-3">
                  {category.allVideos.length > 0 &&
                    category.allVideos.map((video, i) => (
                      <motion.div
                        key={video.id}
                        className="col-lg-4 mb-4"
                        draggable
                        onDragStart={(e) =>
                          dragStarted(e, video, category.id)
                        }
                        whileHover={{
                          scale: 1.05,
                          rotateY: 5,
                          rotateX: -5,
                        }}
                        transition={{ type: "spring", stiffness: 200 }}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <VideoCard
                          displayData={video}
                          insideCategory={true}
                        />
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>📁 Add Category</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <FloatingLabel label="Category Name">
            <Form.Control
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              type="text"
              placeholder="Category"
            />
          </FloatingLabel>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="info" onClick={handleAddCategory}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default Category;