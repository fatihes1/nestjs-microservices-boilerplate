import {NestFactory} from '@nestjs/core';
import {ApiGatewayModule} from './api-gateway.module';
import {createProxyMiddleware} from 'http-proxy-middleware';

async function bootstrap() {
    const app = await NestFactory.create(ApiGatewayModule);

    app.use(
        '/auth',
        createProxyMiddleware({
            target: 'http://auth-service:3001',
            changeOrigin: true,
        }),
    );

    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`API Gateway is running on: http://localhost:${port}`);
}

bootstrap();