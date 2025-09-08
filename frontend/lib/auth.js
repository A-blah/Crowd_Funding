import jwt from 'jsonwebtoken';
import connectDB from '@lib/mongoose';
import User from '@lib/models/User';


export async function verifyToken(request) {
  try {
    // Get token from cookies
    const token = request.cookies.get('token')?.value;
    
    if (!token) {
      return { error: 'No authentication token found' };
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Connect to database and get user
    await connectDB();
    const user = await User.findById(decoded.userId).select('-passwordHash');
    
    if (!user) {
      return { error: 'User not found' };
    }

    return { user };
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return { error: 'Invalid token' };
    }
    if (error.name === 'TokenExpiredError') {
      return { error: 'Token expired' };
    }
    return { error: 'Authentication failed' };
  }
}

export function requireAuth(handler) {
  return async (request) => {
    const auth = await verifyToken(request);
    
    if (auth.error) {
      return new Response(
        JSON.stringify({ error: auth.error }), 
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    // Add user to request object
    request.user = auth.user;
    return handler(request);
  };
}