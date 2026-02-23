import { GuidId } from 'src/modules/ddd/shared/domain/guid-id';
import { Name } from './value-objects/name';
import { Count } from './value-objects/count';
import { State } from './value-objects/state';

export class SampleAggregate {
  constructor(
    public id: GuidId,
    public name: Name,
    public count: Count,
    public state: State,
  ) {}

  protected when(event: any): void {
    switch (event.constructor) {
      case 'SampleCreatedEvent':
        this.id = event.id;
        this.name = event.name;
        this.count = event.count;
        this.state = event.state;
        break;
      case 'SampleUpdatedEvent':
        this.name = event.name;
        this.count = event.count;
        this.state = event.state;
        break;
      case 'SampleDeletedEvent':
        // Handle deletion logic if necessary
        break;
      default:
        // Handle unknown events if necessary
        break;
    }
  }

  protected ensureValidState(): void {
    if (!this.id || !this.name || !this.count || !this.state) {
      throw new Error('Invalid state for SampleAggregate');
    }

    switch (this.state) {
      case State.ACTIVE: {
        if (this.count.value <= 0) {
          throw new Error('Active samples must have a count greater than zero');
        }
        break;
      }

      case State.INACTIVE: {
        if (this.count.value !== 0) {
          throw new Error('Inactive samples must have a count of zero');
        }
        break;
      }

      default:
        throw new Error('Unknown state');
    }
  }
}
