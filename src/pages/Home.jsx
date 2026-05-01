import React, { useState } from "react";
import Add from "../Components/Add";
import { Link } from "react-router-dom";
import View from "../Components/View";
import Category from "../Components/Category";
import { motion } from "framer-motion";

function Home() {
  const [addVideoResponse, setAddVideoResponse] = useState("");
  const [deleteCategoryResponse, setDeleteCategoryResponse] = useState("");
  const [deleteVideoViewResponse, setDeleteVideoViewResponse] = useState("");

  return (
    <div
      className="container-fluid px-3 px-md-5 py-4 text-white"
      style={{ minHeight: "100vh" }}
    >

      {/* HEADER / QUICK ACTION BAR */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mb-4"
      >
        <h2 className="fw-bold m-0">🎬 Media Dashboard</h2>

        <div className="d-flex gap-3 align-items-center flex-wrap justify-content-center">

          <Add setAddVideoResponse={setAddVideoResponse} />

          <Link
            to="/history"
            className="btn btn-outline-light rounded-pill px-3"
          >
            📜 History
          </Link>

        </div>
      </motion.div>

      {/* MINI STATS BAR (NEW FEATURE) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="row g-3 mb-4"
      >
        <div className="col-6 col-md-3">
          <div className="p-3 rounded-4 text-center"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <h6 className="mb-1">Videos</h6>
            <span className="text-info">📹 Active</span>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="p-3 rounded-4 text-center"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <h6 className="mb-1">Categories</h6>
            <span className="text-warning">📁 Organised</span>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="p-3 rounded-4 text-center"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <h6 className="mb-1">Storage</h6>
            <span className="text-success">⚡ Optimized</span>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="p-3 rounded-4 text-center"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <h6 className="mb-1">Status</h6>
            <span className="text-info">🟢 Live</span>
          </div>
        </div>
      </motion.div>

      {/* MAIN DASHBOARD */}
      <div className="row g-4">

        {/* LEFT - VIDEOS */}
        <motion.div
          className="col-12 col-lg-7"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div
            className="p-3 rounded-4 h-100"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <h5 className="mb-3">🎥 All Videos</h5>

            <View
              addVideoResponse={addVideoResponse}
              deleteCategoryResponse={deleteCategoryResponse}
              setDeleteVideoViewResponse={setDeleteVideoViewResponse}
            />
          </div>
        </motion.div>

        {/* RIGHT - CATEGORIES */}
        <motion.div
          className="col-12 col-lg-5"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div
            className="p-3 rounded-4 h-100"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <h5 className="mb-3">📁 Categories</h5>

            <Category
              setDeleteCategoryResponse={setDeleteCategoryResponse}
              deleteVideoViewResponse={deleteVideoViewResponse}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;