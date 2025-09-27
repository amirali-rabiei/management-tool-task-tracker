import request from "supertest";
import express from 'express'
import { startDatabase } from "../config/connection";
import { useRouter } from "../routes";
import app from "../app";



describe("Project API (Integration)", () => {
    it("should return 200 and the project data", async () => {

        const data = {
            name: 'project from test',
            description: 'some...',
            ownerId: 1
        }

        const res = await request(app).post("/projects").send(data);
        expect(res.status).toBe(200);
    });
});
