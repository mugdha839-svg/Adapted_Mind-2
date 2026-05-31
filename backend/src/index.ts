/**
 * Backend Entry Point
 */
import { app } from './app';

const PORT = process.env.PORT ?? 3001;

app.listen(PORT, () => {
  console.log(`🚀 AdaptEd Mind API server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV ?? 'development'}`);
});
