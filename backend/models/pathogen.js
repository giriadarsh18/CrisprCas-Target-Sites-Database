import mongoose from "mongoose";

const TargetSchema = new mongoose.Schema({
  locus_tag: String,
  sequence: String,
  pam: String,
  start_pos: Number,
  end_pos: Number,
  strand: String,
  gc_content: Number,
  function: String,
  repeat_sequence: String,
  spacer_length: Number,
  function_category: String,
  source_database: String
});

const PathogenSchema = new mongoose.Schema({
  name: String,
  strain: String,
  taxonomy_id: String,
  genome_size: Number,
  gc_overall: Number,
  host: String,
  biosafety_level: Number,
  antibiotic_resistance: String,
  pathogenicity_notes: String,
  image_url: String,
  description: String,
  genome_link: String,
  reference_paper: String,
  cas_system: {
    type: { type: String },
    description: String
  },
  target_count: Number,
  targets: [TargetSchema]
});

export default mongoose.model("Pathogen", PathogenSchema);
