var validator = require("email-validator");

const customers = [
  { id: 1, fullName: 'Minh Truong', Gender: 'M', IdentityNo: '036203013133', email: 'truong@gmail.com' },
  { id: 2, fullName: 'Minh Truong2', Gender: 'M', IdentityNo: '036203013123', email: 'truong2@gmail.com' }
];

const policies = [
  { PolicyId: 1, CustomerId: 1, ProductName: 'Health Basic', Premium: 1500000.00, EffectiveDate: '2025-01-01', ExpiryDate: '2026-01-01', Status: 'ACTIVE', CreatedDate: '2025-11-03T14:20:00Z', ModifiedDate: '2025-11-03T14:20:00Z' },
  { PolicyId: 2, CustomerId: 1, ProductName: 'Life Plus 20Y', Premium: 3200000.50, EffectiveDate: '2024-07-15', ExpiryDate: '2025-07-15', Status: 'CANCELLED', CreatedDate: '2024-07-01T08:00:00Z', ModifiedDate: '2024-10-10T09:30:00Z' },
  { PolicyId: 3, CustomerId: 2, ProductName: 'Motor Insurance', Premium: 950000.00, EffectiveDate: '2025-02-01', ExpiryDate: '2026-02-01', Status: 'ACTIVE', CreatedDate: '2025-01-20T03:12:00Z', ModifiedDate: '2025-01-20T03:12:00Z' }
];

// Normalize email to lowercase
const normEmail = (email) => String(email || '').trim().toLowerCase();

// Validate email and IdentityNo uniqueness
function validateEmailIdentityNo(email, identityNo, list = []) {
  const e = normEmail(email);
  if (!e || !identityNo) return false;
  if (!validator.validate(e)) return false;
  const dupEmail = list.some(c => normEmail(c.email) === e);
  const dupIdNo  = list.some(c => c.IdentityNo === identityNo);
  return !dupEmail && !dupIdNo;
}

function nextId() {
  return customers.length ? Math.max(...customers.map(c => c.id)) + 1 : 1;
}



exports.getAllUser = () => {
  return customers;
};

// Service for getting a user by ID
exports.getUserById = (id) => {
  const nId = Number(id);
  const customer = customers.find(c => c.id === nId);
  if (!customer) {
    return { success: false, message: 'Customer not found' };
  }
  return { success: true, customer };
};
// Service for adding a user


exports.addUser = (data = {}) => {
  const { email, IdentityNo, ...others } = data;
  if (!validateEmailIdentityNo(email, IdentityNo, customers)) {
    return { success: false, message: 'Email or IdentityNo is invalid or duplicated' };
  }

  const newUser = {
    id: nextId(),
    ...others,
    email: normEmail(email),
    IdentityNo
  };
  customers.push(newUser);
  return { success: true, message: 'Customer added successfully', customer: newUser };
};

// Service for updating a user
exports.updateUser = (id, data = {}) => {
  const nId = Number(id);
  const idx = customers.findIndex(c => c.id === nId);
  if (idx === -1) return { success: false, message: 'Customer not found' };

  const current = customers[idx];
  const others  = customers.filter(c => c.id !== nId);

  const finalEmail = data.email !== undefined ? data.email : current.email;
  const finalIdNo  = data.IdentityNo !== undefined ? data.IdentityNo : current.IdentityNo;

  if (!validateEmailIdentityNo(finalEmail, finalIdNo, others)) {
    return { success: false, message: 'Email or IdentityNo is invalid or duplicated' };
  }

  const updated = {
    ...current,
    ...data,
    id: current.id,
    email: normEmail(finalEmail),
    IdentityNo: finalIdNo
  };

  customers.splice(idx, 1, updated);
  return { success: true, message: 'Customer updated successfully', customer: updated };
};

// Service for deleting a user
exports.deleteUser = (id) => {
  const nId = Number(id);
  const idx = customers.findIndex(c => c.id === nId);
  if (idx === -1) return { success: false, message: 'Customer not found' };

  let hasActive = false;
  policies.forEach(p => {
    if (p.CustomerId === nId && p.Status === 'ACTIVE') {
      hasActive = true;
    }
  });

  if (hasActive) {
    return { success: false, message: 'Cannot delete: customer has ACTIVE policies' };
  }

  const removed = customers.splice(idx, 1)[0];
  return { success: true, message: 'Customer deleted successfully', customer: removed };
};

//policy_service

exports.getAllPolicies = () => {
    return policies;
}

exports.getPolicy = (id) => {
    const result=policies.find(p=> p.PolicyId==id);
    return result;
}

exports.addPolicy = (newPolicy) => {
    const customer=customers.find(c=> c.id==newPolicy.CustomerId);
    if(!customer) return ({success: false, message:'Customer is not existed!'});
    if(newPolicy.EffectiveDate >= newPolicy.ExpiryDate){
        return ({success:false, message:'ExpiryDate must greater than EffectiveDate'})
    }
    newPolicy.Status='ACTIVE';
    newPolicy.PolicyId=policies.length+1;
    newPolicy.CreatedDate=Date.now();
    newPolicy.ModifiedDate=Date.now();
    policies.push(newPolicy);
    
    return({success:true,message:'Created successfully',policy:newPolicy})
}
exports.cancelPolicy = (cancelPolicyId) => {
    const cancelPolicy=policies.find(p=>p.PolicyId==cancelPolicyId);
    if(!cancelPolicy) return({success:false,message:'Policy not existed!'});
    cancelPolicy.Status='CANCELLED';
    cancelPolicy.ModifiedDate=Date.now();
    return ({success:true,status:cancelPolicy.Status});
}
