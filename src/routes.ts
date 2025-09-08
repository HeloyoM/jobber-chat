import { verifyGatewayRequest } from '@heloyom/shared-develope-tools';
import { Application } from 'express';

const BASE_PATH = '/api/v1/message';

const appRoutes = (app: Application): void => {
    app.use('', () => console.log());
    app.use(BASE_PATH, verifyGatewayRequest, () => console.log());
};

export { appRoutes };