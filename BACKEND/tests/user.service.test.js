const bcrypt = require("bcrypt");
const userService = require("../services/user.service");
const userRepo = require("../repositories/user.repository");

jest.mock("../repositories/user.repository");
jest.mock("bcrypt");

beforeAll(() => {
  jest.spyOn(console, "log").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("User Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("createUser", () => {
    it("should hash password and create user", async () => {
      const data = { nom: "Doe", prenom: "John", motDePasse: "password" };
      const hashedPassword = "hashedPassword";

      bcrypt.hash.mockResolvedValue(hashedPassword);
      const createdUser = { id: 1, ...data, motDePasse: hashedPassword };
      userRepo.create.mockResolvedValue(createdUser);

      const result = await userService.createUser(data);

      expect(bcrypt.hash).toHaveBeenCalledWith("password", 10);
      expect(userRepo.create).toHaveBeenCalledWith({
        ...data,
        motDePasse: hashedPassword,
      });
      expect(result).toEqual(createdUser);
    });
  });

  describe("getAll", () => {
    it("should return all users", async () => {
      const users = [{ id: 1 }, { id: 2 }];
      userRepo.findAll.mockResolvedValue(users);

      const result = await userService.getAll();

      expect(userRepo.findAll).toHaveBeenCalled();
      expect(result).toEqual(users);
    });
  });

  describe("getById", () => {
    it("should return user by id", async () => {
      const user = { id: 1, nom: "Jane" };
      userRepo.findById.mockResolvedValue(user);

      const result = await userService.getById(1);

      expect(userRepo.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(user);
    });
  });

  describe("update", () => {
    it("should hash password if provided and update user", async () => {
      const data = { motDePasse: "newPassword", nom: "Updated" };
      const hashedPassword = "hashedNewPassword";
      bcrypt.hash.mockResolvedValue(hashedPassword);
      const updatedUser = { id: 1, ...data, motDePasse: hashedPassword };
      userRepo.update.mockResolvedValue(updatedUser);

      const result = await userService.update(1, data);

      expect(bcrypt.hash).toHaveBeenCalledWith("newPassword", 10);
      expect(userRepo.update).toHaveBeenCalledWith(1, {
        ...data,
        motDePasse: hashedPassword,
      });
      expect(result).toEqual(updatedUser);
    });

    it("should update user without hashing if no password", async () => {
      const data = { nom: "Updated" };
      const updatedUser = { id: 1, ...data };
      userRepo.update.mockResolvedValue(updatedUser);

      const result = await userService.update(1, data);

      expect(bcrypt.hash).not.toHaveBeenCalled();
      expect(userRepo.update).toHaveBeenCalledWith(1, data);
      expect(result).toEqual(updatedUser);
    });
  });

  describe("delete", () => {
    it("should delete user", async () => {
      userRepo.delete.mockResolvedValue(true);

      const result = await userService.delete(1);

      expect(userRepo.delete).toHaveBeenCalledWith(1);
      expect(result).toBe(true);
    });
  });
});
