import mongoose from "mongoose";
import dotenv from "dotenv";
import Pathogen from "./models/Pathogen.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

const data = [
  {
    name: "E.coli",
    strain: "K-12 MG1655",
    description:
      "A common gut bacterium often used as a model organism in microbiology and genetics research.",
    genome_link: "https://www.ncbi.nlm.nih.gov/gene/?term=E.coli",
    reference_paper: "https://academic.oup.com/nar/search-results?page=1&q=E.coli&fl_SiteID=5127&SearchSourceType=1&allJournals=1",
    cas_system: {
      type: "Cas9",
      description: "CRISPR-associated endonuclease involved in adaptive immunity."
    },
    target_count: 3,
    targets: [
      {
        locus_tag: "b0001",
        sequence: "GACTACGTAGCTAGTACGTA",
        pam: "GGG",
        start_pos: 105,
        end_pos: 124,
        strand: "+",
        gc_content: 50,
        function: "DNA helicase domain-containing protein"
      },
      {
        locus_tag: "b0002",
        sequence: "TCGATGCTAGGATGACGTTG",
        pam: "AGG",
        start_pos: 207,
        end_pos: 226,
        strand: "-",
        gc_content: 55,
        function: "Effector protein used for site-specific DNA cleavage."
      },
      {
        locus_tag: "b0003",
        sequence: "GGTACCGTTAGCTAGCTAGG",
        pam: "TGG",
        start_pos: 402,
        end_pos: 421,
        strand: "+",
        gc_content: 48,
        function: "ATP-binding transport protein"
      }
    ]
  },
  {
    name: "Staphylococcus aureus",
    strain: "N315",
    description:
      "A Gram-positive bacterium responsible for skin infections, pneumonia, and toxic shock syndrome.",
    genome_link: "https://www.ncbi.nlm.nih.gov/genome/?term=staphylococcus+aureus+n315",
    reference_paper: "https://academic.oup.com/nar/search-results?page=1&q=Staphylococcus%20aureus&fl_SiteID=5127&SearchSourceType=1&allJournals=1",
    cas_system: {
      type: "Cas9",
      description: "Effector protein used for site-specific DNA cleavage."
    },
    target_count: 2,
    targets: [
      {
        locus_tag: "SA001",
        sequence: "AACGTAGTCGATCGTACGTA",
        pam: "TGG",
        start_pos: 315,
        end_pos: 334,
        strand: "+",
        gc_content: 45,
        function: "Nuclease-related gene"
      },
      {
        locus_tag: "SA002",
        sequence: "CGTACGATCGGATAGCTTGA",
        pam: "AGG",
        start_pos: 800,
        end_pos: 819,
        strand: "-",
        gc_content: 52,
        function: "Ribonuclease domain protein"
      }
    ]
  },
  {
    name: "Mycobacterium tuberculosis",
    strain: "H37Rv",
    description:
      "The causative agent of tuberculosis, featuring a complex cell wall structure and drug resistance mechanisms.",
    genome_link: "https://www.ncbi.nlm.nih.gov/gene/?term=Mycobacterium%20Tuberculosis",
    reference_paper: "https://academic.oup.com/nar/search-results?page=1&q=Mycobacterium%20tuberculosis&fl_SiteID=5127&SearchSourceType=1&allJournals=1",
    cas_system: {
      type: "Cas1-Cas2",
      description: "CRISPR-Cas complex responsible for spacer acquisition."
    },
    target_count: 3,
    targets: [
      {
        locus_tag: "MTB001",
        sequence: "ATGCGTACGCTAGTGGGCTA",
        pam: "GGG",
        start_pos: 502,
        end_pos: 521,
        strand: "+",
        gc_content: 60,
        function: "Transposase family protein"
      },
      {
        locus_tag: "MTB002",
        sequence: "CGTATGCGATCGTAGCTAGC",
        pam: "AGG",
        start_pos: 890,
        end_pos: 909,
        strand: "-",
        gc_content: 54,
        function: "Oxidoreductase enzyme"
      },
      {
        locus_tag: "MTB003",
        sequence: "TACGATCGTACGGGTTAGTC",
        pam: "TGG",
        start_pos: 1320,
        end_pos: 1339,
        strand: "+",
        gc_content: 49,
        function: "Lipid metabolism-associated protein"
      }
    ]
  },
  {
    name: "Salmonella enterica",
    strain: "Typhimurium LT2",
    description:
      "A foodborne pathogen that causes gastroenteritis and typhoid-like diseases in humans and animals.",
    genome_link: "https://www.ncbi.nlm.nih.gov/genome/?term=salmonella+enterica+typhimurium+lt2",
    reference_paper: "https://pubmed.ncbi.nlm.nih.gov/11234002/",
    cas_system: {
      type: "Cas3",
      description: "Signature protein of Type I CRISPR system, involved in interference."
    },
    target_count: 2,
    targets: [
      {
        locus_tag: "SE001",
        sequence: "GCTAGTACGTACGGATCGTA",
        pam: "GGG",
        start_pos: 250,
        end_pos: 269,
        strand: "+",
        gc_content: 47,
        function: "Helicase-related protein"
      },
      {
        locus_tag: "SE002",
        sequence: "TAGCTAGTACGTTGACGTCA",
        pam: "TGG",
        start_pos: 980,
        end_pos: 999,
        strand: "-",
        gc_content: 53,
        function: "CRISPR interference-associated gene"
      }
    ]
  },
  {
    name: "Pseudomonas aeruginosa",
    strain: "PAO1",
    description:
      "An opportunistic pathogen known for antibiotic resistance and biofilm formation.",
    genome_link: "https://www.ncbi.nlm.nih.gov/genome/?term=pseudomonas+aeruginosa+pao1",
    reference_paper: "https://pubmed.ncbi.nlm.nih.gov/11230162/",
    cas_system: {
      type: "Cas12a (Cpf1)",
      description: "Type V CRISPR effector with single RNA-guided endonuclease activity."
    },
    target_count: 3,
    targets: [
      {
        locus_tag: "PA001",
        sequence: "ATCGTAGCTAGCGTACGTAG",
        pam: "TTTV",
        start_pos: 415,
        end_pos: 434,
        strand: "+",
        gc_content: 51,
        function: "Outer membrane porin protein"
      },
      {
        locus_tag: "PA002",
        sequence: "CGTAGTACGTTGATCGTAGC",
        pam: "GGG",
        start_pos: 760,
        end_pos: 779,
        strand: "-",
        gc_content: 49,
        function: "DNA-binding transcription factor"
      },
      {
        locus_tag: "PA003",
        sequence: "TGCATCGTAGTTGACGTAGC",
        pam: "AGG",
        start_pos: 1100,
        end_pos: 1119,
        strand: "+",
        gc_content: 52,
        function: "Efflux pump regulator"
      }
    ]
  }
];

async function seedData() {
  try {
    await Pathogen.deleteMany({});
    await Pathogen.insertMany(data);
    console.log("Database seeded with CRISPR/Cas pathogen data!");
    process.exit();
  } catch (error) {
    console.error("Error inserting data:", error);
    process.exit(1);
  }
}

seedData();
