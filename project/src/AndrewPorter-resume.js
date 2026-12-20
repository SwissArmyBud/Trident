
// Helpers and personal info come from AndrewPorter-header.js

// *********************** EDUCATION BLOCK ***********************
const educationBlocks = [
  {
    type: "h5",
    class: "no-bm",
    html: "CSU Monterey Bay, 2017"
  },
  {
    type: "p",
    class: "b tx-green",
    html: "Bachelor's Degree in Computer Science, <i>with distinction</i>"
  },
  {
    type: "ul",
    class: "slim-bm",
    list: {
      class:"tiny-bm",
      items:[
        "Double Specialization: <i>Networking & Security</i> and <i>Data Science</i>",
        "ETS Major Field Test - 93<sup>rd</sup> percentile versus national scores",
        "President, Association of Computing Machinery campus chapter",
      ]
    }
  }
];
// Get DOM node from field
const getEducationNode = (field) => {
  let edNode = nodeOf(field.type).addClass(field.class);
  // Fill node
  if(field.type != "ul"){
    // Simple HTML
    edNode.html(field.html);
  } else {
    // Unordered List
    field.list.items.map( html => nodeOf("li")
                                 .html(html)
                                 .addClass(field.list.class) )
                    .map( node => appendTo(node, edNode));
  }
  return edNode;
};
const educationBlock = nodeOf("div")
                      .attr("id", "educationBlock")
                      .addClass("eleven columns");
educationBlocks.map(getEducationNode)
               .map(node => appendTo(node, educationBlock));


// *********************** EXPERIENCE BLOCK ***********************
const experienceInfo = [
  // {
  //   company: "Enterprise Holdings",
  //   title: "Senior Customer Service Rep",
  //   dates: "2013 - 2017",
  //   duties: [
  //     "Key holder, supervised 5 employees and inventory worth $15 million",
  //   ],
  //   positions: [ ]
  // },
  {
    company: "MBay Systems",
    title: "Embedded Engineer, Fullstack - June 2021",
    dates: "2017 - 2021",
    duties: [
      "Built hardware prototypes, wrote firmware, and designed final PCBs",
      "Created cloud-based software for device services and integrations"
    ],
    positions: [ ]
  },
  {
    company: "Capital Insurance Group",
    title: "Senior Software Engineer, Billing & Payments - March 2021",
    dates: "2020 - 2022",
    duties: [
      "Develop functionality and fix bugs in Guidewire InsuranceSuite",
      "Create or improve DevOps approaches for all of CIG's applications",
      "Onboard, mentor, crosstrain both new hires and current engineers"
    ],
    positions: [
      {
        name: "Team Lead, Billing & Payments Production Support - Nov 2020",
        duties: [
          "Led team of 6 through bug triage, patch, test, and deployment of fixes",
          "Direct responsibility for Billing Center and Internal Payment Solutions"
        ]
      },
      {
        name: "Software Engineer, Billing & Payments - March 2020",
        duties: [
          "Implemented D.O.I. compliant COVID relief in Guidewire Billing Center",
          // "Also performed feature development on Policy Center and Legacy apps"
        ]
      },
    ]
  },
  {
    company: "Autodesk",
    title: "Senior Software Engineer, Platform Services - September 2022",
    dates: "2022 - 2025",
    duties: [
      "Tech Lead on greenfield highly-customized Backstage implementation, for an Internal Developer Portal with 5000+ users across the company",
      "Internship mentor and cross-trained internal IDP contributor teams",
      "Owned & maintained high volume Tier-2 API in Autodesk Platform Services at \"four nines\" across 3 commercial geo-regions plus FedRAMP",
      "Contributed to Developer Enablement tooling & systems across APS"
    ],
    positions: [ ]
  },
  {
    company: "315Concepts",
    title: "Founder - 2026",
    dates: "current",
    duties: [
      "Founded device and services company for IoT, cloud, and applied AI",
      "Built and launched CHaaS, a retail IoT device and subscription service for monitoring AI coding sessions, on Cloudflare Workers and K3S/NATS",
      "Released open source tooling for K3S, Traefik, Ory, and AI agents"
    ],
    positions: [ ]
  }
];
const getExperienceNode = (field) => {
  let elTemp;

  // Container node
  let node = nodeOf("row");

  // Header blob
  let blob = nodeOf("div").addClass("one columns");
  elTemp = nodeOf("div").addClass("blob bg-gray");
  appendTo(elTemp, blob);
  appendTo(blob, node);

  // Create text element
  let text = nodeOf("div").addClass("eleven columns");
  // Add text header
  elTemp = nodeOf("h5").addClass("no-bm")
                       .text(field.company + ", " + field.dates);
  appendTo(elTemp, text);
  elTemp = nodeOf("p").addClass("b tx-green")
                      .text(field.title);
  appendTo(elTemp, text);
  appendTo(text, node);
  // Start ul element
  let ul = nodeOf("ul").addClass("slim-bm");
  // Map all top-level duties into list
  field.duties.map( d => nodeOf('li').text(d).addClass("tiny-bm") )
              .map(n => appendTo(n, ul));
  // Push positions into list with headers
  field.positions.map( (p) => {
    // Create positions header and map
    elTemp = nodeOf("p").text(p.name).addClass("slim-tm b");
    appendTo(elTemp, ul);
    p.duties.map(d => nodeOf("li").text(d).addClass("tiny-bm"))
            .map(n => appendTo(n, ul));
  });
  appendTo(ul, text);
  return node;
};
let experienceBlock;
let mapExperienceFields = (selector) => {
  let sibling = $(selector);
  experienceInfo
    .map(getExperienceNode)
    .map( n => sibling[0].after(n[0]) );
};


// *********************** SKILLS BLOCK ***********************
const skillsInfo = [
  {
    title: "SOFT SKILLS",
    class: "skills",
    list: {
      class: "",
      items: [
        "Growth mindset and open to feedback from all levels",
        "Quick learner and enjoy designing usable solutions",
        "Customer-first perspective on project value delivery",
        "Effective and consistent communication across teams",
        "Capable of technical writing for variety of audiences"
      ]
    }
  },
  {
    title: "HARD SKILLS",
    class: "skills",
    list: {
      class: "",
      items: [
        "Ability to navigate and debug large code bases effectively, using basic tools and methods",
        "Capable of quickly becoming productive in new languages, frameworks, and environments",
        "Leveraging DevOps and continuous integration for low-friction build/test/deploy workflows",
        "Utilizing cloud providers and virtualized resources, with strong networking fundamentals",
        "Designing agentic workflows and LLM applications using RAG, tool calling, and MCP integrations",
        "Training and evaluating machine learning models, backed by a Data Science specialization",
        "Integrating model inference into applications, with caching, retries, and request logging",
        "Commercializing AI-backed products, from prototype through retail device and paid subscription",
        "Hardware and PCB design, plus software engineering for \"smart\" device conversions"
      ]
    }
  },
  {
    title: "LANGUAGES & PLATFORMS",
    class: "solos",
    list: {
      class: "bg-green",
      items: [
        "JavaScript & Node",
        "C & C++",
        "C# & .NET",
        "Java & Springboot",
        "React",
        "Golang",
        "MySQL & Postgres",
        "Jenkins",
        "Docker", "Kubernetes",
        "Terraform", "Ansible",
        "BASH & PowerShell",
        "Git",
        "Linux",
        "AWS", "GCP", "Azure",
        "DigitalOcean", "Cloudflare"
      ]
    }
  },
  {
    title: "OPEN SOURCE CONTRIBUTIONS",
    class: "",
    list: {
      class: "",
      items: [
        "Web3.js, OpenClaw, Clawdmeter",
        "Backstage, React Email"
      ]
    }
  }
];

const getNodeFromSkill = (skill) => {
  let node = nodeOf("div");
  let head = nodeOf("h5").addClass("no-bm ul-green").text(skill.title);
  let list = nodeOf("ul").addClass("slim-bm " + skill.class);
  skill.list.items.map( text => nodeOf("li")
                               .addClass("tiny-bm " + skill.list.class)
                               .text(text))
                  .map( n => appendTo(n, list) );
  appendTo(head, node);
  appendTo(list, node);
  return node;
};
const skillBlocks = skillsInfo.map(getNodeFromSkill);

$(function(){

  mapExperienceFields("#experienceInfoSibling");

  let edBlock = $("#educationInfo");
  appendTo(educationBlock, edBlock);

  let skillBlock = $("#skillsInfo");
  skillBlocks.map(n => appendTo(n, skillBlock) );

});
