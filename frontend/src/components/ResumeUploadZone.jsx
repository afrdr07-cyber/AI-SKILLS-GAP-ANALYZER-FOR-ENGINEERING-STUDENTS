import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Box, Typography, Button, LinearProgress, Alert } from "@mui/material";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";

const ResumeUploadZone = ({ onFileSelect, isLoading }) => {
  const [file, setFile] = useState(null);

  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const selectedFile = acceptedFiles[0];
        setFile(selectedFile);
        onFileSelect(selectedFile);
      }
    },
    [onFileSelect],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "application/msword": [".doc"],
      "text/plain": [".txt"],
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Box
        {...getRootProps()}
        sx={{
          border: "2px dashed",
          borderColor: isDragActive ? "primary.main" : "grey.300",
          borderRadius: 2,
          p: 4,
          textAlign: "center",
          cursor: "pointer",
          backgroundColor: isDragActive ? "action.hover" : "background.paper",
          transition: "all 0.3s ease",
          "&:hover": {
            borderColor: "primary.main",
            backgroundColor: "action.hover",
          },
        }}
      >
        <input {...getInputProps()} />

        <motion.div
          animate={{ scale: isDragActive ? 1.1 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <Upload
            size={48}
            style={{ margin: "0 auto", marginBottom: "16px", color: "#667eea" }}
          />
        </motion.div>

        <Typography variant="h6" gutterBottom>
          {isDragActive
            ? "Drop your resume here"
            : "Drag & drop your resume here"}
        </Typography>

        <Typography color="textSecondary" sx={{ mb: 2 }}>
          Supported formats: PDF, DOCX, DOC, TXT
        </Typography>

        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
        >
          Choose File
        </Button>

        {file && !isLoading && (
          <Alert severity="success" sx={{ mt: 2 }}>
            ✓ File selected: {file.name}
          </Alert>
        )}

        {isLoading && (
          <Box sx={{ mt: 2 }}>
            <LinearProgress />
            <Typography variant="body2" sx={{ mt: 1 }}>
              Processing your resume...
            </Typography>
          </Box>
        )}
      </Box>
    </motion.div>
  );
};

export default ResumeUploadZone;
