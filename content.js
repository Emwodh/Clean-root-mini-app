/* Edit only this file to add content.
   video: paste your YouTube link.  notes: one string per paragraph.
   questions: {q, options, answer}. answer is the position of the right option, starting at 0.
   Keep unit ids unchanged, because saved progress uses them. */
const unit = (id, title, more = {}) => ({id, title, video: "", notes: [], questions: [], ...more});

const COURSES = [
 {id:"math", name:"Mathematics", icon:"∑", color:"#ffa987", units:[
  unit("m1","Propositional logic and set theory",{
   notes:["A proposition is a statement that is either true or false, but not both.",
          "The implication p → q is false only when p is true and q is false."],
   questions:[{q:"If p is true and q is false, what is p → q?",options:["True","False"],answer:1}]}),
  unit("m2","Real and complex number systems"),
  unit("m3","Functions"),
  unit("m4","Analytic geometry")
 ]},
 {id:"physics", name:"Physics", icon:"⚛", color:"#7fd3f2", units:[
  unit("p1","Preliminaries: units and vectors",{
   notes:["A scalar has magnitude only. A vector has magnitude and direction."],
   questions:[{q:"Which of these is a vector?",options:["Mass","Velocity","Time"],answer:1}]}),
  unit("p2","Kinematics and dynamics"),
  unit("p3","Fluid mechanics"),
  unit("p4","Heat and thermodynamics"),
  unit("p5","Oscillations, waves and optics"),
  unit("p6","Electromagnetism and electronics"),
  unit("p7","Cross-cutting applications of physics")
 ]}
];
