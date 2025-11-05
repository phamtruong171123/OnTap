const customerService = require('../services/customer.service');

exports.getAllUsers = (req, res) => {
  try {
    const users = customerService.getAllUser();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

exports.getUserById = (req, res) => {
  try {
    const customer = customerService.getUserById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

exports.addNewCustomer = (req, res) => {
  try {
    const newCustomer = customerService.addUser(req.body);
    if (!newCustomer.success) {
      return res.status(400).json({ message: newCustomer.message });
    }
    return res.status(201).json({ message: newCustomer.message, customer: newCustomer.customer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

exports.updateCustomer = (req, res) => {
  try {
    const updatedCustomer = customerService.updateUser(req.params.id, req.body);
    if (!updatedCustomer.success) {
      return res.status(400).json({ message: updatedCustomer.message });
    }
    return res.status(200).json({ message: updatedCustomer.message, customer: updatedCustomer.customer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

exports.deleteCustomer = (req, res) => {
  try {
    const result = customerService.deleteUser(req.params.id);
    if (!result.success) {
      return res.status(400).json({ message: result.message });
    }
    return res.status(200).json({ message: result.message, customer: result.customer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

exports.getAllPolicies = (req,res) => {
    try {
        const result=customerService.getAllPolicies();
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
}

exports.getPolicy = (req,res) => {
    try {
        const result=customerService.getPolicy(req.params.id);
        if(!result){
            return res.status(404).json({message:'Not found!'});
        }
        return res.status(200).json({result})
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
}

exports.addNewPolicy = (req,res) => {
    try {
        const newPolicy=customerService.addPolicy(req.body);
    if(!newPolicy.success){
        return res.status(400).json({message:newPolicy.message})
    }
    return res.status(201).json({ message: newPolicy.message, policy: newPolicy.policy });
    } catch (error) {
         return res.status(500).json({ message: 'Server error', error });
    }

}

exports.cancelPolicy = (req,res) => {
    try {
        const result=customerService.cancelPolicy(req.params.id);
        if(!result.success) return res.status(404).json({message:'Not found'});
        return res.status(200).json({message:'Cancelled Successfully', status:result.status})
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
}
