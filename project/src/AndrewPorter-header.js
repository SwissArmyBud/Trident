
// Shared helpers and page header, included by both the resume and the cv
const nodeOf = type => $("<" + type + ">");
const appendTo = (child, parent) => parent[0].appendChild(child[0]);

// Personal Information for injection
const personalInfo = {
  name: "Andrew Porter",
  title: "Software Engineer",
  tagline: "A passion for all things computing, all the time.",
  envelope: "SwissArmyBud@gmail.com", // Short-circuit FA-Icon for *EMAIL* key
  linkedin: "linkedin.com/in/SwissArmyBud",
  github: "github.com/SwissArmyBud"
};

// *********************** NAME BLOCKS ***********************
// List of name/title/tag blocks
const nameBlocks = [
  { type: "h3", class: "no-bm", id: "name" },
  { type: "h5", class: "no-bm tx-green", id: "title" },
  { type: "p", class: "b no-bm", id: "tagline" }
];
// Get DOM node from block
const getNameNode = (block) => nodeOf(block.type)
                              .addClass(block.class)
                              .text(personalInfo[block.id]);

// Get base div and append created nodes
const nameBlock = nodeOf("div")
                 .attr("id", "nameBlock")
                 .addClass("six columns");
nameBlocks.map(getNameNode)
          // Direct append until microCash fixed
          .map(node => appendTo(node, nameBlock));


// *********************** CONTACT BLOCKS ***********************
// List of contact areas, linked to PI keys above
const contactBlocks = [
  "envelope",
  "linkedin",
  "github"
];
// Get DOM node from string
const getContactNode = (field) => {
  let headline = nodeOf("h5")
                 .addClass("no-bm d-ibl v-align")
                 .text(personalInfo[field]);
  let icon = nodeOf("div").addClass("fa d-ibl v-align " + field);
  let node = nodeOf("div");
  // Direct append until microCash fixed
  appendTo(headline, node);
  appendTo(icon, node);
  return node;
};
// Get base div and append created nodes
const contactBlock = nodeOf("div")
                    .attr("id", "contactBlock")
                    .addClass("five columns");
contactBlocks.map(getContactNode)
             // Direct append until microCash fixed
             .map(node => appendTo(node, contactBlock));

$(function(){

  // Direct append until microCash fixed
  let piBlock = $("#personalInfo");
  appendTo(nameBlock, piBlock);
  appendTo(contactBlock, piBlock);

});
