require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/database');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start server
const startServer = async () => {
    try {
        // Connect to database
        await connectDB();

        // Start Express server
        const server = app.listen(PORT, () => {
            console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   🚀 Mini User Management API Server                     ║
║                                                          ║
║   Environment: ${process.env.NODE_ENV || 'development'}                            ║
║   Port: ${PORT}                                            ║
║   Health: http://localhost:${PORT}/health                   ║
║                                                          ║
║   API Endpoints:                                         ║
║   • Auth:  http://localhost:${PORT}/api/auth               ║
║   • Users: http://localhost:${PORT}/api/users              ║
║   • Admin: http://localhost:${PORT}/api/admin              ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
      `);
        });

        // Handle unhandled promise rejections
        process.on('unhandledRejection', (err) => {
            console.error('❌ UNHANDLED REJECTION! Shutting down...');
            console.error(err.name, err.message);
            server.close(() => {
                process.exit(1);
            });
        });

        // Handle uncaught exceptions
        process.on('uncaughtException', (err) => {
            console.error('❌ UNCAUGHT EXCEPTION! Shutting down...');
            console.error(err.name, err.message);
            process.exit(1);
        });

        // Graceful shutdown
        process.on('SIGTERM', () => {
            console.log('👋 SIGTERM received. Shutting down gracefully...');
            server.close(() => {
                console.log('Process terminated!');
            });
        });

    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
