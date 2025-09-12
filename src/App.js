// import React from "react";
// import { AppBar, Toolbar, Typography, Container, Box, Card, CardContent, Grid, IconButton } from "@mui/material";
// import { GitHub, LinkedIn, Twitter } from "@mui/icons-material";
// import { motion } from "framer-motion";

// const sections = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

// export default function Portfolio() {
//   return (
//     <Box>
//       {/* Navbar */}
//       <AppBar position="fixed" color="primary">
//         <Toolbar>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>Kiran Kumar</Typography>
//           {sections.map((section) => (
//             <Typography key={section} variant="button" sx={{ ml: 2, cursor: "pointer" }}>
//               {section}
//             </Typography>
//           ))}
//         </Toolbar>
//       </AppBar>

//       <Toolbar /> {/* Spacer */}

//       {/* Hero Section */}
//       <Container sx={{ py: 8 }}>
//         <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
//           <Typography variant="h2" gutterBottom>Hi, I'm Kiran Kumar</Typography>
//           <Typography variant="h5" gutterBottom color="text.secondary">React-Native / React.js Developer</Typography>
//           <Box sx={{ mt: 2 }}>
//             <IconButton href="https://github.com/KirankumarKumavat" target="_blank"><GitHub /></IconButton>
//             <IconButton href="https://linkedin.com/in/kirankumar-kumavat-1812741aa" target="_blank"><LinkedIn /></IconButton>
//             <IconButton href="https://twitter.com/kirankumar9157" target="_blank"><Twitter /></IconButton>
//           </Box>
//         </motion.div>
//       </Container>

//       {/* About Section */}
//       <Container id="About" sx={{ py: 8 }}>
//         <motion.div initial={{ x: -100, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
//           <Typography variant="h4" gutterBottom>About Me</Typography>
//           <Typography>
//             Passionate software developer with 3.5+ years of experience, dedicated to creating innovative solutions and ensuring exceptional user
//             experiences. Skilled in collaborative development, problem-solving, and staying updated on emerging technologies.
//           </Typography>
//         </motion.div>
//       </Container>

//       {/* Skills Section */}
//       <Container id="Skills" sx={{ py: 8 }}>
//         <motion.div initial={{ x: 100, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
//           <Typography variant="h4" gutterBottom>Skills</Typography>
//           <Grid container spacing={2}>
//             {["React Native", "React.js", "Redux", "JavaScript", "TypeScript", "Firebase", "GitHub", "Android Studio", "XCode", "Jest"].map((skill) => (
//               <Grid item xs={6} md={3} key={skill}>
//                 <Card>
//                   <CardContent>
//                     <Typography align="center">{skill}</Typography>
//                   </CardContent>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>
//         </motion.div>
//       </Container>

//       {/* Experience Section */}
//       <Container id="Experience" sx={{ py: 8 }}>
//         <motion.div initial={{ y: 100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
//           <Typography variant="h4" gutterBottom>Experience</Typography>
//           {[
//             { role: "Software Developer", company: "It Idol Technology", duration: "12/2023 - Present" },
//             { role: "Associate Software Developer", company: "Triveni Global Software Services", duration: "07/2023 - 10/2023" },
//             { role: "Jr Software Developer", company: "Tristate Technology LLP", duration: "06/2022 - 07/2023" }
//           ].map((exp) => (
//             <Box key={exp.company} sx={{ mb: 2 }}>
//               <Typography variant="h6">{exp.role} - {exp.company}</Typography>
//               <Typography color="text.secondary">{exp.duration}</Typography>
//             </Box>
//           ))}
//         </motion.div>
//       </Container>

//       {/* Projects Section */}
//       <Container id="Projects" sx={{ py: 8 }}>
//         <motion.div initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
//           <Typography variant="h4" gutterBottom>Projects</Typography>
//           {[
//             "Leva App - Authentication, Full-Stack Contributions",
//             "Gift-Shopping App - Notifications & Store Hosting",
//             "Shine App - Reward System",
//             "Superloop - Animations, Redux, API",
//             "TeleMedicine - API + UI Enhancements"
//           ].map((project) => (
//             <Typography key={project} sx={{ mt: 1 }}>- {project}</Typography>
//           ))}
//         </motion.div>
//       </Container>

//       {/* Education Section */}
//       <Container id="Education" sx={{ py: 8 }}>
//         <motion.div initial={{ rotate: -5, opacity: 0 }} whileInView={{ rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
//           <Typography variant="h4" gutterBottom>Education</Typography>
//           <Typography>MCA - Sardar Patel University (7.72/10)</Typography>
//           <Typography>BCA - Veer Narmad South Gujarat University (6.52/10)</Typography>
//           <Typography>High School - Valsad</Typography>
//         </motion.div>
//       </Container>

//       {/* Contact Section */}
//       <Container id="Contact" sx={{ py: 8, mb: 8 }}>
//         <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
//           <Typography variant="h4" gutterBottom>Contact</Typography>
//           <Typography>Email: kumavatkiran15@gmail.com</Typography>
//           <Typography>Phone: +91 9157190949</Typography>
//         </motion.div>
//       </Container>
//     </Box>
//   );
// }

// import React from "react";
// import { AppBar, Toolbar, Typography, Container, Box, IconButton, Avatar } from "@mui/material";
// import { GitHub, LinkedIn, Twitter } from "@mui/icons-material";
// import { motion } from "framer-motion";
// import { Typewriter } from "react-simple-typewriter";

// const sections = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];

// export default function Portfolio() {
//   return (
//     <Box sx={{ bgcolor: "#1e1e1e", minHeight: "100vh", color: "#fff" }}>
//       {/* Navbar */}
//       <AppBar position="fixed" sx={{ bgcolor: "#2c2c2c" }}>
//         <Toolbar>
//           <Typography variant="h6" sx={{ flexGrow: 1, fontFamily: 'monospace' }}>Kiran Kumar</Typography>
//           {sections.map((section) => (
//             <Typography key={section} variant="button" sx={{ ml: 2, cursor: "pointer", fontFamily: 'monospace' }}>
//               {section}
//             </Typography>
//           ))}
//         </Toolbar>
//       </AppBar>

//       <Toolbar /> {/* Spacer */}

//       {/* Hero Section */}
//       <Container sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 10 }}>
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
//           <Avatar
//             src="/assets/profile.jpg" // Make sure your profile picture is in public/assets folder
//             sx={{ width: 200, height: 200, mb: 4 }}
//           />
//         </motion.div>

//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
//           <Typography variant="h4" sx={{ fontFamily: 'monospace', mb: 2 }}>
//             <Typewriter
//               words={["Hi, I am Kiran Kumar"]}
//               loop={1}
//               cursor
//               cursorStyle='|'
//               typeSpeed={70}
//               deleteSpeed={50}
//               delaySpeed={1000}
//             />
//           </Typography>
//         </motion.div>

//         <Box sx={{ mt: 2 }}>
//           <IconButton href="https://github.com/KirankumarKumavat" target="_blank" sx={{ color: "white" }}>
//             <GitHub fontSize="large" />
//           </IconButton>
//           <IconButton href="https://linkedin.com/in/kirankumar-kumavat-1812741aa" target="_blank" sx={{ color: "white" }}>
//             <LinkedIn fontSize="large" />
//           </IconButton>
//           <IconButton href="https://twitter.com/kirankumar9157" target="_blank" sx={{ color: "white" }}>
//             <Twitter fontSize="large" />
//           </IconButton>
//         </Box>
//       </Container>
//     </Box>
//   );
// }

import React, { useEffect } from "react";
import { CssBaseline, Box } from "@mui/material";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Education from "./Components/Education";
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <Box sx={{ bgcolor: "#1e1e1e", color: "#fff" }}>
      <CssBaseline />
      <Navbar />
      <Hero />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </Box>
  );
}

export default App;

