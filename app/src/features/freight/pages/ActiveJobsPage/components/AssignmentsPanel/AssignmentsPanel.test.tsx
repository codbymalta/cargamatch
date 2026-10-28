import { fireEvent, render, screen } from "@/src/test-utils";
import { mockAssignments } from "./AssignmentsPanel.data";
import { AssignmentsPanel } from "./AssignmentsPanel";

describe("AssignmentsPanel", () => {
    it("renders an assigned freight", () => {
        // Arrange
        const onAccept = jest.fn();
        const onReject = jest.fn();

        // Act
        render(
            <AssignmentsPanel
                assignments={mockAssignments}
                onAccept={onAccept}
                onReject={onReject}
            />,
        );

        // Assert
        expect(screen.getByText("Outros")).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: /aceitar trabalho/i }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: /recusar/i }),
        ).toBeInTheDocument();
    });

    it("calls onAccept with the assignment id", () => {
        // Arrange
        const onAccept = jest.fn();
        const onReject = jest.fn();

        render(
            <AssignmentsPanel
                assignments={mockAssignments}
                onAccept={onAccept}
                onReject={onReject}
            />,
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", { name: /aceitar trabalho/i }),
        );

        // Assert
        expect(onAccept).toHaveBeenCalledTimes(1);
        expect(onAccept).toHaveBeenCalledWith(mockAssignments[0].id);
        expect(onReject).not.toHaveBeenCalled();
    });

    it("calls onReject with the assignment id", () => {
        // Arrange
        const onAccept = jest.fn();
        const onReject = jest.fn();

        render(
            <AssignmentsPanel
                assignments={mockAssignments}
                onAccept={onAccept}
                onReject={onReject}
            />,
        );

        // Act
        fireEvent.click(screen.getByRole("button", { name: /recusar/i }));

        // Assert
        expect(onReject).toHaveBeenCalledTimes(1);
        expect(onReject).toHaveBeenCalledWith(mockAssignments[0].id);
        expect(onAccept).not.toHaveBeenCalled();
    });

    it("offers delivery completion for an in-progress freight", () => {
        // Arrange
        const onAccept = jest.fn();
        const onReject = jest.fn();

        const inProgressAssignments = mockAssignments.map((assignment) => ({
            ...assignment,
            status: "EM_ANDAMENTO" as const,
        }));
        const onComplete = jest.fn();

        // Act
        render(
            <AssignmentsPanel
                assignments={inProgressAssignments}
                onAccept={onAccept}
                onReject={onReject}
                onComplete={onComplete}
            />,
        );

        // Assert
        expect(screen.getByText("Outros")).toBeInTheDocument();

        fireEvent.click(
            screen.getByRole("button", { name: /finalizar entrega/i }),
        );

        expect(onComplete).toHaveBeenCalledWith(mockAssignments[0].id);
    });
    it("renders the loading state", () => {
        // Arrange
        const onAccept = jest.fn();
        const onReject = jest.fn();

        // Act
        render(
            <AssignmentsPanel
                assignments={[]}
                isLoading
                onAccept={onAccept}
                onReject={onReject}
            />,
        );

        // Assert
        expect(screen.getByText(/carregando/i)).toBeInTheDocument();

        expect(
            screen.queryByRole("button", { name: /aceitar trabalho/i }),
        ).not.toBeInTheDocument();
    });

    it("renders the empty state when there are no assignments", () => {
        // Arrange
        const onAccept = jest.fn();
        const onReject = jest.fn();

        // Act
        render(
            <AssignmentsPanel
                assignments={[]}
                onAccept={onAccept}
                onReject={onReject}
            />,
        );

        // Assert
        expect(
            screen.getByText(/nenhuma atribuição ativa/i),
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("button", { name: /aceitar trabalho/i }),
        ).not.toBeInTheDocument();
    });
    it("disables actions while an assignment request is pending", () => {
        // Arrange
        const onAccept = jest.fn();
        const onReject = jest.fn();

        // Act
        render(
            <AssignmentsPanel
                assignments={mockAssignments}
                pendingAssignmentId={mockAssignments[0].id}
                onAccept={onAccept}
                onReject={onReject}
            />,
        );

        // Assert
        expect(
            screen.getByRole("button", { name: /aceitar trabalho/i }),
        ).toBeDisabled();

        expect(
            screen.getByRole("button", { name: /recusar/i }),
        ).toBeDisabled();
    });

    it("uses a fallback when the dispatcher name is not available", () => {
        // Arrange
        const onAccept = jest.fn();
        const onReject = jest.fn();

        const assignmentsWithoutDispatcherName = mockAssignments.map(
            (assignment) => ({
                ...assignment,
                dispatcher: {
                    companyName: "",
                },
            }),
        );

        // Act
        render(
            <AssignmentsPanel
                assignments={assignmentsWithoutDispatcherName}
                onAccept={onAccept}
                onReject={onReject}
            />,
        );

        // Assert
        expect(
            screen.getByRole("heading", {
                name: /despachante desconhecido/i,
            }),
        ).toBeInTheDocument();
    });
});
