const mongoose = require('mongoose');

const BankSchema = new mongoose.Schema({
  accountNumber: { type: String },
  holderName: { type: String },
});

const BranchSchema = new mongoose.Schema({
  branchCode: { type: String, required: true },
  branchName: { type: String, required: true },
  ifsc: { type: String },
  address: { type: String },
  pincode: { type: String },
  street: { type: String },
  state: { type: String },
  city: { type: String },
  banks: [BankSchema],
}, { timestamps: true });

module.exports = mongoose.model('Branch', BranchSchema);
