/**
 * @openapi
 * /api/customers:
 *   get:
 *     summary: Retrieve a list of customers
 *     responses:
 *       200:
 *         description: A list of customers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   fullName:
 *                     type: string
 *                     example: Minh Truong
 *                   Gender:
 *                     type: string
 *                     enum: [M, F]
 *                     example: M
 *                   IdentityNo:
 *                     type: string
 *                     example: "036203013133"
 *                   email:
 *                     type: string
 *                     format: email
 *                     example: truong@gmail.com
 */
