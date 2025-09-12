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
    <Container id="Skills" sx={{ py: 12 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontFamily: "serif",
            mb: 10,
            color: "whitesmoke",
            fontWeight: "bold",
            letterSpacing: 2,
          }}
        >
          MY SKILLS
        </Typography>

        <Grid container spacing={5} justifyContent="center">
          {skills.map((skill, index) => {
            const SkillContent = (
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 12px 20px rgba(255, 255, 255, 0.1)",
                }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <Box
                  sx={{
                    bgcolor: "#2c2c2c",
                    borderRadius: 4,
                    p: 4,
                    height: "100%",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease-in-out",
                    minHeight: 220,
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      height: 120,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 3,
                    }}
                  >
                    <img
                      src={skill.image}
                      alt={skill.name}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                        borderRadius: 12,
                      }}
                    />
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#fff",
                      fontFamily: "monospace",
                      fontWeight: 600,
                      fontSize: "1.1rem",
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
                    style={{ textDecoration: "none" }}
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
    </Container>
  );
}
