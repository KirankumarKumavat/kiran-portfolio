import React from "react";
import { Container, Grid, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";
import ReactNative from "../../src/assets/react-native-1.png";
import ReactJs from "../../src/assets/reactjs.png";
import Javascripts from "../../src/assets/Javascripts.jpg";
import Redux from "../../src/assets/Redux.png";
import social from "../../src/assets/social.png";
import GitHub from "../../src/assets/GitHub.png";
import Android from "../../src/assets/Android.png";
import xcode from "../../src/assets/xcode.jpg";

const skills = [
  {
    name: "React-Native",
    image: ReactNative,
    link: "https://reactnative.dev/",
  },
  { name: "React.js", image: ReactJs, link: "https://reactjs.org/" },
  { name: "Redux", image: Redux, link: "https://redux.js.org/" },
  {
    name: "JavaScript",
    image: Javascripts,
    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  { name: "Firebase", image: social, link: "https://firebase.google.com/" },
  {
    name: "GitHub",
    image: GitHub,
    link: "https://github.com/KirankumarKumavat",
  },
  {
    name: "Android Studio",
    image: Android,
    link: "https://developer.android.com/studio",
  },
  { name: "Xcode", image: xcode, link: "https://developer.apple.com/xcode/" },
];

export default function Skills() {
  return (
    <Box
      id="Skills"
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "linear-gradient(135deg, #232526 0%, #414345 100%)",
        py: { xs: 6, md: 10 },
        px: { xs: 1, sm: 2, md: 0 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ width: "100%" }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontFamily: "serif",
            mb: 4,
            letterSpacing: 2,
            color: "white",
            textShadow: "0 4px 24px #000a",
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          My Skills
        </Typography>

        <Grid
          container
          spacing={{ xs: 2, sm: 3, md: 4 }}
          justifyContent="center"
          alignItems="stretch"
        >
          {skills.map((skill, index) => {
            const SkillContent = (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                whileHover={{ scale: 1.06, boxShadow: "0 8px 32px #00e6d855" }}
                whileTap={{ scale: 0.98 }}
                style={{ height: "100%" }}
              >
                <Box
                  sx={{
                    bgcolor: "rgba(44,44,44,0.85)",
                    borderRadius: 5,
                    p: { xs: 3, sm: 4 },
                    height: "100%",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s",
                    minHeight: 200,
                    boxShadow: "0 4px 32px #0004",
                    border: "1.5px solid rgba(255,255,255,0.08)",
                    backdropFilter: "blur(6px)",
                    "&:hover": {
                      boxShadow: "0 12px 32px #00e6d855",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      height: 100,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    <img
                      src={skill.image}
                      alt={skill.name}
                      style={{
                        maxWidth: "80%",
                        maxHeight: "100%",
                        objectFit: "contain",
                        borderRadius: 12,
                        boxShadow: "0 2px 12px #0007",
                        background: "#fff1",
                        padding: 8,
                      }}
                    />
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#00e6d8",
                      fontFamily: "monospace",
                      fontWeight: 700,
                      fontSize: { xs: 16, md: 18 },
                      letterSpacing: 1,
                    }}
                  >
                    {skill.name}
                  </Typography>
                </Box>
              </motion.div>
            );

            return (
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                {skill.link ? (
                  <a
                    href={skill.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "none",
                      display: "block",
                      height: "100%",
                    }}
                  >
                    {SkillContent}
                  </a>
                ) : (
                  SkillContent
                )}
              </Grid>
            );
          })}
        </Grid>
      </motion.div>
    </Box>
  );
}
