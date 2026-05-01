import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteHistory, getAllhistory } from "../service/allAPI";
import { motion } from "framer-motion";

function History() {
  const [videoHistory, setVideoHistory] = useState([]);

  useEffect(() => {
    getHistory();
  }, []);

  const getHistory = async () => {
    try {
      const result = await getAllhistory();
      setVideoHistory(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleHistory = async (videoId) => {
    try {
      await deleteHistory(videoId);
      getHistory();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container my-5 text-white">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>📜 Watch History</h3>

        <Link
          to="/home"
          className="text-white text-decoration-none fs-5"
        >
          ⬅ Back Home
        </Link>
      </div>

      {/* EMPTY STATE */}
      {videoHistory.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-danger fs-3 fw-bold text-center"
        >
          No History Found 🚫
        </motion.div>
      ) : (
        <>
          {/* TABLE (DESKTOP ONLY) */}
          <div className="table-responsive d-none d-md-block">
            <table className="table table-dark table-hover border border-secondary">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Caption</th>
                  <th>Link</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {videoHistory.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.caption}</td>
                    <td>
                      <a
                        href={item.youTubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-info"
                      >
                        Watch
                      </a>
                    </td>
                    <td>{item.formatedDate}</td>
                    <td>
                      <button
                        className="btn btn-sm"
                        onClick={() => deleHistory(item.id)}
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CARDS (MOBILE ONLY) */}
          <div className="d-md-none">
            {videoHistory.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 mb-3 rounded-4"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div className="d-flex justify-content-between">
                  <h6 className="mb-2">#{index + 1} {item.caption}</h6>
                  <button
                    className="btn btn-sm text-danger"
                    onClick={() => deleHistory(item.id)}
                  >
                    🗑
                  </button>
                </div>

                <p className="text-white-50 mb-1">
                  📅 {item.formatedDate}
                </p>

                <a
                  href={item.youTubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-info"
                >
                  ▶ Watch Video
                </a>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default History;